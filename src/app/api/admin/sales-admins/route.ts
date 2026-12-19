import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, md5Hash } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { ensureSeeded } from "@/lib/seed";
import { Login } from "@/models";

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  await ensureSeeded();

  const salesAdmins = await Login.find(
    { userrole: "salesadmin" },
    { _id: 1, uid: 1, username: 1, userrole: 1, created_at: 1 }
  )
    .sort({ uid: 1 })
    .lean();

  return NextResponse.json({ salesAdmins });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    await ensureSeeded();

    const body = await req.json();
    const username = String(body?.username || "").trim();
    const rawHash =
      typeof body?.passwordHash === "string"
        ? body.passwordHash.trim().toLowerCase()
        : "";
    const isValidHexHash = /^[a-f0-9]{32}$/.test(rawHash);
    const password = String(body?.password || "");

    if (!username || username.length < 3) {
      return NextResponse.json(
        { error: "Username must be at least 3 characters." },
        { status: 400 }
      );
    }
    if (!isValidHexHash && (!password || password.length < 6)) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const existing = await Login.findOne({ username }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "Username already exists." },
        { status: 409 }
      );
    }

    const lastUser = await Login.findOne().sort({ uid: -1 }).lean();
    const nextUid = lastUser ? (lastUser.uid || 0) + 1 : 2;

    const created = await Login.create({
      uid: nextUid,
      userrole: "salesadmin",
      username,
      password: isValidHexHash ? rawHash : md5Hash(password),
      created_at: new Date(),
    });

    return NextResponse.json({
      success: true,
      salesAdmin: {
        _id: created._id,
        uid: created.uid,
        username: created.username,
        userrole: created.userrole,
        created_at: created.created_at,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await req.json();
    const uid = Number(body?.uid);
    const username = String(body?.username || "").trim();
    const rawHash =
      typeof body?.passwordHash === "string"
        ? body.passwordHash.trim().toLowerCase()
        : "";
    const isValidHexHash = /^[a-f0-9]{32}$/.test(rawHash);
    const password =
      typeof body?.password === "string" ? body.password : "";

    if (!Number.isFinite(uid)) {
      return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
    }
    if (!username || username.length < 3) {
      return NextResponse.json(
        { error: "Username must be at least 3 characters." },
        { status: 400 }
      );
    }
    if (!isValidHexHash && password && password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const target = await Login.findOne({ uid, userrole: "salesadmin" });
    if (!target) {
      return NextResponse.json(
        { error: "Sales admin not found." },
        { status: 404 }
      );
    }

    const duplicate = await Login.findOne({
      username,
      uid: { $ne: uid },
    }).lean();
    if (duplicate) {
      return NextResponse.json(
        { error: "Username already exists." },
        { status: 409 }
      );
    }

    target.username = username;
    if (isValidHexHash) {
      target.password = rawHash;
    } else if (password) {
      target.password = md5Hash(password);
    }
    await target.save();

    return NextResponse.json({
      success: true,
      salesAdmin: {
        _id: target._id,
        uid: target.uid,
        username: target.username,
        userrole: target.userrole,
        created_at: target.created_at,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const uidParam = req.nextUrl.searchParams.get("uid");
    const uid = Number(uidParam);

    if (!Number.isFinite(uid)) {
      return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
    }

    const res = await Login.deleteOne({ uid, userrole: "salesadmin" });
    if (res.deletedCount === 0) {
      return NextResponse.json(
        { error: "Sales admin not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

