"use server"
import { cookies } from "next/headers";

export async function createSession(token: string, usertype: string) {
  const cookieStore = await cookies();

  cookieStore.set("session", token, {
    httpOnly: true, // prevents XSS - more secure
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });

  cookieStore.set("userRole", usertype, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
}

export async function getSessionData() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  const role = cookieStore.get("userRole")?.value;
  return { token, role };
}

export async function DeleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  cookieStore.delete('userRole');
  console.log("cookies deleted");
}
