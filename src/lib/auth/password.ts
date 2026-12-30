import "server-only";
import bcrypt from "bcryptjs";

const BCRYPT_COST = 12;
// Valid 60-char cost-12 dummy hash keeps timing consistent when an email does not exist.
const DUMMY_PASSWORD_HASH =
  "$2b$12$q80tC8ZpZu1rrMubTKRyYOppYXVRlOjvNm3HU2OOLPTJDRmotuCD2";

export async function hashPassword(plainPassword: string): Promise<string> {
  return bcrypt.hash(plainPassword, BCRYPT_COST);
}

export async function verifyPassword(
  plainPassword: string,
  storedHash: string | null | undefined,
): Promise<boolean> {
  const hashToCheck = storedHash || DUMMY_PASSWORD_HASH;
  const matched = await bcrypt.compare(plainPassword, hashToCheck);
  return Boolean(storedHash) && matched;
}
