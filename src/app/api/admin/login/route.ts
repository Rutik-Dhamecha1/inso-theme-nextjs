import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@/lib/seed";
import { Login } from "@/models";
import { md5Hash, signSession, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await ensureSeeded();
    const { username, password, passwordHash } = await req.json();

    const rawHash =
      typeof passwordHash === "string" ? passwordHash.trim().toLowerCase() : "";
    const isValidHexHash = /^[a-f0-9]{32}$/.test(rawHash);

    if (!username || (!isValidHexHash && !password)) {
      return NextResponse.json(
        { success: false, error: "Username and password are required" },
        { status: 400 }
      );
    }

    const md5password = isValidHexHash ? rawHash : md5Hash(String(password));
    const user = await Login.findOne({
      username: String(username).trim(),
      password: md5password,
    }).lean();

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials. Please try again." },
        { status: 401 }
      );
    }

    const token = signSession({
      username: user.username,
      userrole: user.userrole,
    });

    const res = NextResponse.json({
      success: true,
      user: { username: user.username, userrole: user.userrole },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    return NextResponse.json(
      { success: false, error: String(err) },
      { status: 500 }
    );
  }
}

