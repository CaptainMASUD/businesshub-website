import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import ContactMessage from "@/models/contact-message.model";

export function serializeContact(contact) {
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

export async function GET(req) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const contacts = await ContactMessage.find({})
    .sort({ createdAt: -1, _id: -1 })
    .lean();

  const total = contacts.length;
  const newMessages = contacts.filter((contact) => contact.status === "new")
    .length;
  const resolved = contacts.filter((contact) => contact.status === "resolved")
    .length;

  return NextResponse.json({
    success: true,
    stats: {
      total,
      newMessages,
      resolved,
    },
    contacts: contacts.map(serializeContact),
  });
}
