export function passwordStrength(password) {
  if (password.length < 8) return 0;

  const mixed = /[a-z]/i.test(password) && /\d/.test(password);

  if (password.length >= 12 && mixed) return 3;
  if (mixed) return 2;
  return 1;
}