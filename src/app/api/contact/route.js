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
    const body = await req.json();
    const payload = {
      name: String(body.name || "").trim().slice(0, 100),
      phone: String(body.phone || "").trim().slice(0, 30),
      email: String(body.email || "").trim().toLowerCase().slice(0, 100),
      projectType: String(body.projectType || "").trim().slice(0, 100),
      subject: String(body.subject || "").trim().slice(0, 200),
      message: String(body.message || "").trim().slice(0, 5000),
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await connectDB();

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
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to send message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
