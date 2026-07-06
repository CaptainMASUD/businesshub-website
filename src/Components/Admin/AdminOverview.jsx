import UserAvatar from "@/Components/Shared/UserAvatar";
import {
  FaBlog,
  FaEnvelopeOpenText,
  FaLayerGroup,
  FaUserGear,
  FaUsers,
} from "react-icons/fa6";

export default function AdminOverview({
  blogs = [],
  contacts = [],
  onViewChange,
  plans = [],
  stats,
  users,
}) {
  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: FaUsers,
      tone: "bg-[#EEF2FF] text-[#4F46E5]",
      view: "users",
    },
    {
      title: "Admins",
      value: stats.adminUsers,
      icon: FaUserGear,
      tone: "bg-[#F5F3FF] text-[#7C3AED]",
      view: "users",
    },
    {
      title: "Blogs",
      value: blogs.length,
      icon: FaBlog,
      tone: "bg-[#ECFEFF] text-[#0891B2]",
      view: "blogs",
    },
    {
      title: "Contacts",
      value: contacts.length,
      icon: FaEnvelopeOpenText,
      tone: "bg-[#EEF2FF] text-[#4F46E5]",
      view: "contacts",
    },
    {
      title: "Plans",
      value: plans.length,
      icon: FaLayerGroup,
      tone: "bg-[#F0FDF4] text-[#16A34A]",
      view: "plans",
    },
  ];

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_330px]">
      <section className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <button
                type="button"
                key={card.title}
                onClick={() => onViewChange?.(card.view)}
                className="cursor-pointer rounded-[1.35rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 text-left shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_14px_34px_rgba(17,17,17,0.07)] transition hover:-translate-y-1 hover:border-[#4F46E5]/30 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.9),0_20px_44px_rgba(79,70,229,0.14)]"
              >
                <div className="rounded-[1rem] border border-white/80 bg-[#F3F3F1] p-5">
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${card.tone}`}
                  >
                    <Icon />
                  </div>
                  <p className="text-sm font-bold text-zinc-500">{card.title}</p>
                  <h3 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-black">
                    {card.value}
                  </h3>
                  <p className="mt-3 text-xs font-extrabold text-[#4F46E5]">
                    Open {card.view}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold tracking-[-0.04em] text-black">
                User Growth
              </h3>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#4F46E5] shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
                This month
              </span>
            </div>
            <div className="mt-6 flex h-[260px] items-end gap-3">
              {[42, 58, 46, 72, 64, 88, 76, 96, 84, 112, 104, 128].map(
                (height, index) => (
                  <div
                    key={height + index}
                    className="flex flex-1 flex-col items-center gap-3"
                  >
                    <div
                      className="w-full rounded-t-xl bg-[linear-gradient(180deg,#7C3AED,#4F46E5)] shadow-[0_12px_24px_rgba(79,70,229,0.18)]"
                      style={{ height }}
                    />
                    <span className="text-[10px] font-extrabold text-zinc-400">
                      {index + 1}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <aside className="space-y-5">
        <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
            <div className="mx-auto grid h-44 w-44 place-items-center rounded-full border-[12px] border-white border-t-[#4F46E5] border-r-[#7C3AED]">
              <div className="text-center">
                <p className="text-3xl font-extrabold text-black">
                  {stats.totalUsers}
                </p>
                <p className="text-xs font-bold text-zinc-500">accounts</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-center">
              <Metric
                label="Admins"
                value={stats.adminUsers}
                onClick={() => onViewChange?.("users")}
              />
              <Metric
                label="Members"
                value={stats.regularUsers}
                onClick={() => onViewChange?.("users")}
              />
            </div>
          </div>
        </div>

        <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold tracking-[-0.04em] text-black">
                Recent Users
              </h3>
              <button
                type="button"
                onClick={() => onViewChange?.("users")}
                className="cursor-pointer rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#4F46E5] shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-[#EEF2FF]"
              >
                View all
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {users.map((user) => (
                <UserMini key={user.id} user={user} />
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Metric({ label, value, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer rounded-2xl bg-white p-3 text-center shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-[#EEF2FF]"
    >
      <p className="text-lg font-extrabold text-black">{value}</p>
      <p className="text-xs font-bold text-zinc-500">{label}</p>
    </button>
  );
}

function UserMini({ user }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
      <UserAvatar user={user} className="h-10 w-10" />
      <div className="min-w-0">
        <p className="truncate text-sm font-extrabold text-black">
          {user.fullName || user.username}
        </p>
        <p className="truncate text-xs font-semibold text-zinc-500">
          {user.email}
        </p>
      </div>
    </div>
  );
}
