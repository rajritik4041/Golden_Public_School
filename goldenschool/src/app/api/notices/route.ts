import { NextResponse } from "next/server";
import { getNotices, createNotice, updateNotice, deleteNotice } from "@/lib/storage";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const all = searchParams.get("all") === "true";

  let notices = getNotices();
  if (!all) {
    notices = notices.filter((n) => n.published !== false);
  }
  if (category && category !== "All") {
    notices = notices.filter(
      (n) => n.category.toLowerCase() === category.toLowerCase()
    );
  }

  return NextResponse.json(notices);
}

export async function POST(request: Request) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.title || !body.description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      );
    }

    const newNotice = createNotice({
      title: body.title,
      category: body.category || "General",
      date: body.date || new Date().toISOString().split("T")[0],
      description: body.description,
      isImportant: Boolean(body.isImportant),
      downloadUrl: body.downloadUrl || "#",
      published: body.published !== undefined ? Boolean(body.published) : true,
    });

    return NextResponse.json(newNotice, { status: 201 });
  } catch (err) {
    console.error("Create notice error:", err);
    return NextResponse.json({ error: "Failed to create notice" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: "Notice ID is required" }, { status: 400 });
    }

    const updated = updateNotice(body.id, body);
    if (!updated) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err) {
    console.error("Update notice error:", err);
    return NextResponse.json({ error: "Failed to update notice" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Notice ID is required" }, { status: 400 });
    }

    const success = deleteNotice(id);
    return NextResponse.json({ success });
  } catch (err) {
    console.error("Delete notice error:", err);
    return NextResponse.json({ error: "Failed to delete notice" }, { status: 500 });
  }
}

