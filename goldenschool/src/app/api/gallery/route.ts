import { NextResponse } from "next/server";
import { getGallery, createGalleryItem, deleteGalleryItem } from "@/lib/storage";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const all = searchParams.get("all") === "true";

  let items = getGallery();
  if (!all) {
    items = items.filter((g) => g.published !== false);
  }
  if (category && category !== "All") {
    items = items.filter(
      (g) => g.category.toLowerCase() === category.toLowerCase()
    );
  }

  return NextResponse.json(items);
}

export async function POST(request: Request) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.title || !body.imageUrl) {
      return NextResponse.json(
        { error: "Title and image URL are required" },
        { status: 400 }
      );
    }

    const newItem = createGalleryItem({
      title: body.title,
      category: body.category || "School Campus",
      imageUrl: body.imageUrl,
      caption: body.caption || "",
      published: body.published !== undefined ? Boolean(body.published) : true,
    });

    return NextResponse.json(newItem, { status: 201 });
  } catch (err) {
    console.error("Create gallery item error:", err);
    return NextResponse.json({ error: "Failed to create gallery item" }, { status: 500 });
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
      return NextResponse.json({ error: "Gallery item ID is required" }, { status: 400 });
    }

    const success = deleteGalleryItem(id);
    return NextResponse.json({ success });
  } catch (err) {
    console.error("Delete gallery item error:", err);
    return NextResponse.json({ error: "Failed to delete gallery item" }, { status: 500 });
  }
}

