"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FaEnvelopeOpenText,
  FaPhoneAlt,
  FaTrash,
  FaUser,
} from "react-icons/fa";

const statusOptions = ["new", "read", "resolved"];

export default function AdminContacts({
  contacts,
  onContactsChange,
  token,
}) {
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const filteredContacts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return contacts;

    return contacts.filter((contact) =>
      [
        contact.name,
        contact.phone,
        contact.email,
        contact.projectType,
        contact.subject,
        contact.message,
        contact.status,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [contacts, search]);

  const updateStatus = async (contact, status) => {
    if (contact.status === status) return;

    setMessage("");
    setUpdatingId(contact.id);

    try {
      const response = await fetch(`/api/admin/contacts/${contact.id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to update message.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onContactsChange();
      toast.success("Message status updated.");
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setUpdatingId("");
    }
  };

  const deleteContact = async (contact) => {
    const confirmed = window.confirm(`Delete message from ${contact.name}?`);

    if (!confirmed) return;

    setMessage("");
    setUpdatingId(contact.id);

    try {
      const response = await fetch(`/api/admin/contacts/${contact.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to delete message.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onContactsChange();
      toast.success("Contact message deleted.");
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
        <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
                <FaEnvelopeOpenText />
              </span>
              <div>
                <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                  Contact Messages
                </h3>
                <p className="mt-1 text-sm font-semibold text-zinc-500">
                  Manage website inquiries from the contact page
                </p>
              </div>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-[#4F46E5] shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
              {contacts.length} total
            </div>
          </div>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search messages by name, email, phone, service, or status"
            className="mt-5 h-12 w-full rounded-[14px] border border-[#DEDEDC] bg-white px-4 text-sm font-bold text-black outline-none transition placeholder:text-zinc-400 focus:border-[#4F46E5]"
          />
        </div>
      </div>

      <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
        <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1]">
          {message && (
            <div className="border-b border-red-100 bg-red-50 px-5 py-3 text-sm font-bold text-red-600">
              {message}
            </div>
          )}

          <div className="grid gap-4 p-5">
            {filteredContacts.map((contact) => (
              <article
                key={contact.id}
                className="rounded-[1.2rem] border border-white/80 bg-[#F6F6F4] p-2 shadow-[0_14px_34px_rgba(17,17,17,0.07)]"
              >
                <div className="rounded-[1rem] border border-white bg-[#F3F3F1] p-5">
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                    <div className="min-w-0">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <StatusBadge status={contact.status} />
                        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-zinc-500">
                          {contact.projectType}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-zinc-500">
                          {new Date(contact.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <h4 className="text-lg font-extrabold tracking-[-0.04em] text-black">
                        {contact.subject}
                      </h4>
                      <p className="mt-2 max-w-4xl text-sm font-medium leading-6 text-zinc-600">
                        {contact.message}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold text-zinc-600">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2">
                          <FaUser className="text-[#4F46E5]" />
                          {contact.name}
                        </span>
                        <a
                          href={`mailto:${contact.email}`}
                          className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 transition hover:text-[#4F46E5]"
                        >
                          <FaEnvelopeOpenText className="text-[#4F46E5]" />
                          {contact.email}
                        </a>
                        <a
                          href={`tel:${contact.phone}`}
                          className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 transition hover:text-[#4F46E5]"
                        >
                          <FaPhoneAlt className="text-[#4F46E5]" />
                          {contact.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <select
                        value={contact.status}
                        onChange={(event) =>
                          updateStatus(contact, event.target.value)
                        }
                        disabled={updatingId === contact.id}
                        className="h-10 cursor-pointer rounded-xl border border-[#DEDEDC] bg-white px-3 text-sm font-extrabold text-black outline-none transition focus:border-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => deleteContact(contact)}
                        disabled={updatingId === contact.id}
                        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white text-red-500 shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                        aria-label={`Delete message from ${contact.name}`}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {!filteredContacts.length && (
              <div className="rounded-[1.2rem] border border-dashed border-[#CFCFCD] bg-white p-8 text-center text-sm font-bold text-zinc-500">
                No contact messages found.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusBadge({ status }) {
  const styles = {
    new: "bg-[#EEF2FF] text-[#4F46E5]",
    read: "bg-[#ECFEFF] text-[#0891B2]",
    resolved: "bg-[#F0FDF4] text-[#16A34A]",
  };

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-extrabold capitalize ${
        styles[status] || styles.new
      }`}
    >
      {status}
    </span>
  );
}
