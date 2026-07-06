import { NextResponse } from "next/server";
import connectDB from "@/lib/dbConfig";
import ContactMessage from "@/models/contact-message.model";

function serializeContact(contact) {
  return {
    id: String(contact._id),
    name: contact.name || "",
    phone: contact.phone || "",
    email: contact.email || "",
    projectType: contact.projectType || "",
    subject: contact.subject || "",
    message: contact.message || "",
    status: contact.status || "new",
    createdAt: contact.createdAt,
    updatedAt: contact.updatedAt,
  };
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const payload = {
      name: String(body.name || "").trim(),
      phone: String(body.phone || "").trim(),
      email: String(body.email || "").trim().toLowerCase(),
      projectType: String(body.projectType || "").trim(),
      subject: String(body.subject || "").trim(),
      message: String(body.message || "").trim(),
    };

    if (
      !payload.name ||
      !payload.phone ||
      !payload.email ||
      !payload.projectType ||
      !payload.subject ||
      !payload.message
    ) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    const contact = await ContactMessage.create(payload);

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully.",
        contact: serializeContact(contact),
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to send message.",
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}
