"use client";

export default function UserAvatar({
  className = "h-10 w-10",
  imageClassName = "",
  textClassName = "text-sm bg-[#4F46E5] text-white",
  user,
}) {
  const name = user?.fullName || user?.username || "U";
  const initial = name.charAt(0).toUpperCase();

  if (user?.profileImageUrl) {
    return (
      <span
        className={`block shrink-0 overflow-hidden rounded-full bg-[#EEF2FF] ${className}`}
      >
        <img
          src={user.profileImageUrl}
          alt={name}
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      </span>
    );
  }

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-extrabold ${className} ${textClassName}`}
    >
      {initial}
    </span>
  );
}
