import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET is not set. Add it to your .env file.");
}

export interface TokenPayload {
  id: string;
  email: string;
  name: string;
  role: string;
}

/**
 * Sign a short-lived (7 day) bearer token for an operator.
 */
export function signToken(operator: {
  id: string;
  email: string;
  name: string;
  role: string;
}): string {
  return jwt.sign(
    { id: operator.id, email: operator.email, name: operator.name, role: operator.role },
    secret as jwt.Secret,
    { expiresIn: "7d" }
  );
}

/**
 * Verify the `Authorization: Bearer <token>` header.
 * Returns the decoded payload, or null if missing/invalid.
 */
export function verifyToken(authHeader: string | null): TokenPayload | null {
  if (!authHeader) return null;

  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) return null;

  try {
    return jwt.verify(token, secret as jwt.Secret) as TokenPayload;
  } catch {
    return null;
  }
}
