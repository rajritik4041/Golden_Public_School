import { NextResponse } from "next/server";
import {
  getEnquiries,
  createEnquiry,
  updateEnquiryStatus,
  deleteEnquiry,
} from "@/lib/storage";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = getEnquiries();
  return NextResponse.json(enquiries);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { parentName, studentName, targetClass, phone, email, message } = body;

    // Validation
    if (!parentName || parentName.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid Parent / Guardian Name" },
        { status: 400 }
      );
    }
    if (!studentName || studentName.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid Student Name" },
        { status: 400 }
      );
    }
    if (!targetClass) {
      return NextResponse.json(
        { error: "Please select the Grade / Class interested in" },
        { status: 400 }
      );
    }
    const cleanPhone = (phone || "").replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number" },
        { status: 400 }
      );
    }

    const saved = createEnquiry({
      parentName: parentName.trim(),
      studentName: studentName.trim(),
      targetClass,
      phone: cleanPhone,
      email: email ? email.trim() : "",
      message: message ? message.trim() : "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully. Our admission team will contact you soon.",
        id: saved.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit enquiry. Please try again." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json(
        { error: "ID and status are required" },
        { status: 400 }
      );
    }

    const success = updateEnquiryStatus(id, status);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("Update enquiry error:", error);
    return NextResponse.json(
      { error: "Failed to update enquiry status" },
      { status: 500 }
    );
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
      return NextResponse.json(
        { error: "Enquiry ID is required" },
        { status: 400 }
      );
    }

    const success = deleteEnquiry(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("Delete enquiry error:", error);
    return NextResponse.json(
      { error: "Failed to delete enquiry" },
      { status: 500 }
    );
  }
}

