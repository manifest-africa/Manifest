import { randomUUID } from "node:crypto";
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const required = ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET"];
for (const name of required) {
  if (!process.env[name]) {
    throw new Error(`${name} is not set. Add it to backend/.env`);
  }
}

const bucket = process.env.R2_BUCKET;

const client = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

export function buildStorageKey(ownerId) {
  return `users/${ownerId}/${randomUUID()}`;
}

// A ticket for uploading ONE object, valid for 5 minutes.
export function createUploadUrl(key, contentType, size, expiresIn = 300) {
  return getSignedUrl(
    client,
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
      ContentLength: size,
    }),
    { expiresIn, signableHeaders: new Set(["content-type", "content-length"]) }
  );
}

// A ticket for downloading ONE object, valid for 60 seconds.
export function createDownloadUrl(key, filename, expiresIn = 60) {
  return getSignedUrl(
    client,
    new GetObjectCommand({
        Bucket: bucket,
        Key: key,
        ResponseContentDisposition: `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
    }),
    { expiresIn }
  );
}

//Ask R2 what it really has. Returns null when the object does not exist
export async function getObjectInfo(key) {
  try {
    const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    return { size: head.ContentLength, contentType: head.ContentType };
  } catch (err) {
    if (err.name === "NotFound" || err.$metadata?.httpStatusCode === 404) return null;
    throw err;
  }
}

export async function deleteObject(key) {
  await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}