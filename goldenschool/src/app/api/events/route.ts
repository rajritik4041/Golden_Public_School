import { NextResponse } from "next/server";
import { getEvents, createEvent, deleteEvent } from "@/lib/storage";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const events = getEvents();
  return NextResponse.json(events);
}

export async function POST(request: Request) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.title || !body.date) {
      return NextResponse.json(
        { error: "Title and date are required" },
        { status: 400 }
      );
    }

    const newEvent = createEvent({
      title: body.title,
      date: body.date,
      time: body.time || "09:00 AM",
      venue: body.venue || "School Campus",
      category: body.category || "General",
      description: body.description || "",
      imageUrl: body.imageUrl || "",
    });

    return NextResponse.json(newEvent, { status: 201 });
  } catch (error) {
    console.error("Create event error:", error);
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 });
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
      return NextResponse.json({ error: "Event ID is required" }, { status: 400 });
    }

    const success = deleteEvent(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("Delete event error:", error);
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 });
  }
}

