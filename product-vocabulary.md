# Manifest: Product Vocabulary

## Terms

**Library**
A user's personal store of everything they have uploaded. Each user has one Library. It is the top level of a tree: collections and files that sit directly in the Library have no parent.

**Collection**
A named folder inside the Library. A collection can hold files and other collections, and it has at most one parent. No two collections in the same folder can share a name (names can repeat in different folders).

**File**
One uploaded item. We store its name, size, type, owner, the collection it sits in, and where the bytes live in Cloudflare R2. The database holds only this metadata, never the file itself. A file sits in one collection at a time, or directly in the Library. Two files in the same folder may share a name.

**File status**
A file is `pending` from the moment an upload is requested until the system confirms the bytes arrived in storage, and `ready` after that. Only ready files are shown, downloaded, or sent.

**Dispatch**
A delivery created by the sender. The sender picks files and collections, adds recipients, and optionally sets an expiry. A Dispatch is a snapshot: it stores the exact list of files at the moment it is created, and a picked collection is expanded into its files at that moment. Files added to the collection later are not part of it.

**Recipient**
A person a Dispatch is sent to, identified by an email address and an optional name. Every recipient gets their own private link, so the sender can tell who opened what. Recipients do not need an account.

**Link**
The private address a recipient uses to open a Dispatch. It contains a random token, it is shown to the sender once when the Dispatch is created, and only a hash of it is stored. Manifest generates links. The sender sends them by any channel.

**Receipt**
One entry in an append-only log recording what a recipient did: `opened` (they opened their link) or `downloaded` (they downloaded one specific file). Each has a timestamp. No IP addresses are stored.

**Delivery stage**
How far a recipient has got, worked out from the receipts and never stored:
- Dispatched: the Dispatch exists and the recipient has not opened it.
- Opened: at least one `opened` receipt.
- Received: the recipient has downloaded every file in the Dispatch.

**Expiry**
An optional date after which a Dispatch stops working for all its recipients. The files and records stay. It is checked on every access, so no background job is needed.

**Revocation**
The sender switches a Dispatch off at any time. It takes effect immediately.

**Dispatch status**
Whether a Dispatch is `active`, `expired`, or `revoked`. Worked out from its dates, never stored.

**Overview**
The sender's summary screen: their Dispatches and recent activity.

## Relationships

- One user has one Library.
- One collection has at most one parent collection. A collection with no parent sits at the top level of the Library.
- One collection holds many files and many other collections.
- One file sits in at most one collection at a time.
- One Dispatch contains many files (a fixed list). The same file can appear in many Dispatches.
- One Dispatch has one or many recipients. A recipient belongs to exactly one Dispatch.
- One recipient has many receipts. One Dispatch therefore has many receipts.

## Rules

- A collection name is unique within its parent folder, per user. Creating a duplicate fails with "A collection with this name already exists here".
- A collection can be deleted only when it is empty: no sub-collections and no ready files.
- A file appears in the Library only when it is ready. Uploads still pending after an hour are removed automatically.
- The same email can be added only once to one Dispatch.
- A recipient's link is shown once and only its hash is stored. A lost link needs a new one.
- A recipient can open a Dispatch only while it is active: not revoked, and not past its expiry.
- Deleting a file from the Library removes it from every Dispatch it was in. Past receipts are kept.
- Receipts never store IP addresses.

## Decisions

- Collections are folders (a tree), not tags. A file cannot appear in several collections.
- Files are uploaded by the browser straight to Cloudflare R2 with a short-lived presigned URL, and the API confirms the upload before the file counts as ready.
- Login uses server-side sessions in an HttpOnly cookie.
- A Dispatch is a snapshot, so a delivery stays a reliable record of what was sent.
- Each recipient has their own link, because the product promise is knowing who received what.
- Manifest does not send emails in the first version. It generates the links and the sender sends them.

## Open questions

1. The design shows a reference code such as MF-0482. It probably identifies a Dispatch. It needs a counter and is not built yet.
2. The Library table has a Tracking column ("Not dispatched", "Dispatched", "Opened", "Received", "Expiring", "Lapsed"). "Not dispatched" would mean the file is in no Dispatch, "Expiring" a Dispatch expiring within a set window (48 hours is my suggestion), and "Lapsed" an expired or revoked Dispatch. The column follows the latest Dispatch. None of this is confirmed.
3. The design's main navigation is Library, Dispatches, Receipts, and Archive. Overview and Archive need to be reconciled.
4. Should a sender be able to add recipients to a Dispatch after sending it?
5. Should a sender be able to extend an expiry after sending?