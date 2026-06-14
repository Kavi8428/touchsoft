import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const secretKey = process.env.JWT_SECRET || "default-secret";
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ["HS256"],
  });
  return payload;
}

export async function login(formData: FormData) {
  const username = formData.get("username");
  const password = formData.get("password");

  if (
    username === process.env.ADMIN_USER &&
    password === process.env.ADMIN_PASS
  ) {
    const user = { username: "admin" };
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 day
    const session = await encrypt({ user, expires });

    (await cookies()).set("admin-session", session, {
      expires,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    });

    return true;
  }
  return false;
}

export async function logout() {
  (await cookies()).set("admin-session", "", { expires: new Date(0) });
}

export async function getSession() {
  const session = (await cookies()).get("admin-session")?.value;
  if (!session) return null;
  return await decrypt(session);
}
