import { jwtVerify, SignJWT } from "jose";
import type { Role } from "@prisma/client";
import type { SessionUser } from "@/types";

const COOKIE_NAME = "photo_agency_session";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set to at least 32 characters.");
  }
  return new TextEncoder().encode(secret);
}

export { COOKIE_NAME };

export async function signSession(user: SessionUser) {
  return new SignJWT({
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifySession(token: string) {
  const { payload } = await jwtVerify(token, getSecret());
  if (
    typeof payload.userId !== "string" ||
    typeof payload.email !== "string" ||
    typeof payload.name !== "string" ||
    typeof payload.role !== "string"
  ) {
    return null;
  }

  return {
    id: payload.userId,
    name: payload.name,
    email: payload.email,
    role: payload.role as Role
  } satisfies SessionUser;
}
