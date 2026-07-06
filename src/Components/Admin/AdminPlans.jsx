"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FaCheck,
  FaMoneyCheckDollar,
  FaPen,
  FaPlus,
  FaRocket,
  FaTrash,
  FaXmark,
} from "react-icons/fa6";

const emptyForm = {
  name: "",
  price: "",
  yearlyPrice: "",
  period: "/month",
  yearlyPeriod: "/year",
  desc: "",
  button: "Get Started",
  features: "",
  popular: false,
  status: "active",
  sortOrder: 0,
};

export default function AdminPlans({ onPlansChange, plans, token }) {
  const [modalMode, setModalMode] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const isEditing = modalMode === "edit";
  const filteredPlans = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return plans;

    return plans.filter((plan) =>
      [
        plan.name,
        plan.price,
        plan.yearlyPrice,
        plan.desc,
        plan.status,
        ...(plan.features || []),
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [plans, search]);

  const openCreate = () => {
    setModalMode("create");
    setSelectedPlan(null);
    setFormData(emptyForm);
    setMessage("");
  };

  const openEdit = (plan) => {
    setModalMode("edit");
    setSelectedPlan(plan);
    setFormData({
      name: plan.name || "",
      price: plan.price || "",
      yearlyPrice: plan.yearlyPrice || "",
      period: plan.period || "",
      yearlyPeriod: plan.yearlyPeriod || "/year",
      desc: plan.desc || "",
      button: plan.button || "Get Started",
      features: (plan.features || []).join("\n"),
      popular: Boolean(plan.popular),
      status: plan.status || "active",
      sortOrder: plan.sortOrder || 0,
    });
    setMessage("");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedPlan(null);
    setFormData(emptyForm);
    setMessage("");
  };

  const handleChange = (event) => {
    const { checked, name, type, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const getPayload = () => ({
    ...formData,
    sortOrder: Number(formData.sortOrder || 0),
    features: formData.features
      .split("\n")
      .map((feature) => feature.trim())
      .filter(Boolean),
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        isEditing ? `/api/admin/plans/${selectedPlan.id}` : "/api/admin/plans",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(getPayload()),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to save plan.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onPlansChange();
      toast.success(isEditing ? "Plan updated." : "Plan created.");
      closeModal();
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (plan) => {
    const confirmed = window.confirm(`Delete "${plan.name}" plan?`);

    if (!confirmed) return;

    setMessage("");

    try {
      const response = await fetch(`/api/admin/plans/${plan.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to delete plan.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onPlansChange();
      toast.success("Plan deleted.");
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <>
      <section className="space-y-5">
        <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
                  <FaMoneyCheckDollar />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                    Pricing Plans
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-zinc-500">
                    Create plans shown in the home page pricing section
                  </p>
                </div>
              </div>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#111918] px-4 text-sm font-extrabold text-white transition hover:bg-[#4F46E5]"
            >
              <FaPlus />
              New Plan
            </button>
          </div>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search plans by name, price, status, or feature"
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

          <div className="grid gap-5 p-5 xl:grid-cols-3">
            {filteredPlans.map((plan) => (
              <article
                key={plan.id}
                className={`rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[0_14px_34px_rgba(17,17,17,0.07)] ${
                  plan.popular ? "ring-2 ring-[#4F46E5]/25" : ""
                }`}
              >
                <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
                  <div className="mb-6 flex min-h-[30px] items-center justify-between gap-3">
                    <p className="text-sm font-bold text-zinc-500">
                      {plan.name}
                    </p>
                    {plan.popular && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-3 py-1.5 text-xs font-extrabold text-white">
                        <FaRocket className="text-[11px]" />
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-medium tracking-[-0.08em] text-black">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="pb-1.5 text-sm font-medium text-zinc-500">
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 min-h-[72px] text-sm font-medium leading-6 text-zinc-600">
                    {plan.desc}
                  </p>

                  <div className="mt-5 space-y-3">
                    {(plan.features || []).slice(0, 5).map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm font-medium text-zinc-600"
                      >
                        <FaCheck className="shrink-0 text-[#4F46E5]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-zinc-500">
                      {plan.status}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(plan)}
                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#4F46E5] shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-[#EEF2FF]"
                        aria-label={`Edit ${plan.name}`}
                      >
                        <FaPen />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(plan)}
                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-red-500 shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-red-50"
                        aria-label={`Delete ${plan.name}`}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {!filteredPlans.length && (
              <div className="rounded-[1.2rem] border border-dashed border-[#CFCFCD] bg-white p-8 text-center text-sm font-bold text-zinc-500 xl:col-span-3">
                No plans found.
              </div>
            )}
          </div>
        </div>
        </div>
      </section>

      {modalMode && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0B1120]/55 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[1.35rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[0_30px_90px_rgba(15,23,42,0.28)]">
            <div className="rounded-[1.1rem] border border-white/80 bg-[#F3F3F1]">
              <div className="flex items-center justify-between border-b border-[#DEDEDC] p-5">
                <div>
                  <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                    {isEditing ? "Edit Plan" : "New Plan"}
                  </h3>
                  <p className="text-sm font-semibold text-zinc-500">
                    Match the pricing cards on the home page
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-white text-zinc-500 transition hover:text-[#4F46E5]"
                  aria-label="Close"
                >
                  <FaXmark />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Plan Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <Field
                    label="Monthly Price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Yearly Price"
                    name="yearlyPrice"
                    value={formData.yearlyPrice}
                    onChange={handleChange}
                    required={false}
                  />
                  <Field
                    label="Monthly Period"
                    name="period"
                    value={formData.period}
                    onChange={handleChange}
                    required={false}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Field
                    label="Yearly Period"
                    name="yearlyPeriod"
                    value={formData.yearlyPeriod}
                    onChange={handleChange}
                    required={false}
                  />
                  <Field
                    label="Button Text"
                    name="button"
                    value={formData.button}
                    onChange={handleChange}
                  />
                  <Field
                    label="Sort Order"
                    name="sortOrder"
                    type="number"
                    value={formData.sortOrder}
                    onChange={handleChange}
                  />
                </div>

                <Field
                  label="Description"
                  name="desc"
                  value={formData.desc}
                  onChange={handleChange}
                />

                <div>
                  <label className="mb-2 block text-sm font-bold text-black">
                    Features
                  </label>
                  <textarea
                    name="features"
                    value={formData.features}
                    onChange={handleChange}
                    rows={6}
                    placeholder="One feature per line"
                    required
                    className="w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 py-3 text-sm font-semibold text-black outline-none transition placeholder:text-zinc-400 focus:border-[#4F46E5]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-black">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="h-12 w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-semibold text-black outline-none transition focus:border-[#4F46E5]"
                    >
                      <option value="active">Active</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <label className="flex h-12 items-center gap-3 self-end rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-bold text-black">
                    <input
                      type="checkbox"
                      name="popular"
                      checked={formData.popular}
                      onChange={handleChange}
                      className="h-4 w-4 accent-[#4F46E5]"
                    />
                    Mark as popular
                  </label>
                </div>

                {message && (
                  <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
                    {message}
                  </p>
                )}

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="h-11 cursor-pointer rounded-xl border border-[#DEDEDC] bg-white px-4 text-sm font-extrabold text-zinc-600 transition hover:bg-[#F8F8F6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="h-11 cursor-pointer rounded-xl bg-[#4F46E5] px-5 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(79,70,229,0.22)] transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? "Saving..." : isEditing ? "Save Plan" : "Create Plan"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = true,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-black">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="h-12 w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-semibold text-black outline-none transition placeholder:text-zinc-400 focus:border-[#4F46E5]"
      />
    </div>
  );
}
