export function deliveryStage(receipts, fileIds) {
  const downloaded = new Set(
    receipts.filter((r) => r.type === "downloaded").map((r) => String(r.file))
  );

  if (fileIds.length > 0 && fileIds.every((id) => downloaded.has(String(id)))) {
    return "received";
  }
  if (receipts.length > 0) return "opened";
  return "dispatched";
}