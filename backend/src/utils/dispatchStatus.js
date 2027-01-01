export function dispatchStatus(dispatch, now = new Date()) {
  if (dispatch.revokedAt) return "revoked";
  if (dispatch.expiresAt && dispatch.expiresAt <= now) return "expired";
  return "active";
}