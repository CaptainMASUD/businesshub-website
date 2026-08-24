import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import ContactMessage from "@/models/contact-message.model";
import { serializeContact } from "@/app/api/admin/contacts/route";

const statuses = ["new", "read", "resolved"];

function invalidIdResponse() {
  return NextResponse.json(
    { success: false, message: "Invalid contact message id." },
    { status: 400 }
  );
}

export async function PATCH(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) return invalidIdResponse();

  try {
    const body = await req.json();
    const status = statuses.includes(body.status) ? body.status : "";

    if (!status) {
      return NextResponse.json(
        { success: false, message: "Valid status is required." },
        { status: 400 }
      );
    }

    const contact = await ContactMessage.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return NextResponse.json(
        { success: false, message: "Contact message not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Contact message updated.",
      contact: serializeContact(contact),
    });
  } catch (error) {
    console.error("Admin update contact error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update contact message.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) return invalidIdResponse();

  try {
    const contact = await ContactMessage.findByIdAndDelete(id);

    if (!contact) {
      return NextResponse.json(
        { success: false, message: "Contact message not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Contact message deleted.",
      contact: serializeContact(contact),
    });
  } catch (error) {
    console.error("Admin delete contact error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete contact message.",
      },
      { status: 500 }
    );
  }
}
