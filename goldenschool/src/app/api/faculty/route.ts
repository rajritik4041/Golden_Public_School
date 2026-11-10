import { NextResponse } from "next/server";
import {
  getFaculty,
  createFaculty,
  updateFaculty,
  deleteFaculty,
} from "@/lib/storage";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const faculty = getFaculty();
  return NextResponse.json(faculty);
}

export async function POST(request: Request) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.name || !body.designation) {
      return NextResponse.json(
        { error: "Name and designation are required" },
        { status: 400 }
      );
    }

    const created = createFaculty({
      name: body.name,
      designation: body.designation,
      subject: body.subject || "General Education",
      experience: body.experience || "Experienced Faculty",
      imageUrl: body.imageUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
      bio: body.bio || "",
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("Create faculty error:", error);
    return NextResponse.json({ error: "Failed to create faculty record" }, { status: 500 });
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
      return NextResponse.json({ error: "Faculty ID is required" }, { status: 400 });
    }

    const updated = updateFaculty(body.id, body);
    if (!updated) {
      return NextResponse.json({ error: "Faculty member not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update faculty error:", error);
    return NextResponse.json({ error: "Failed to update faculty record" }, { status: 500 });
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
      return NextResponse.json({ error: "Faculty ID is required" }, { status: 400 });
    }

    const success = deleteFaculty(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("Delete faculty error:", error);
    return NextResponse.json({ error: "Failed to delete faculty record" }, { status: 500 });
  }
}

