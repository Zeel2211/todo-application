"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

interface LogoutButtonProps {
  className?: string;
}

export default function LogoutButton({ className = "" }: LogoutButtonProps) {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/signin" })}
      className={`flex w-full items-center gap-3 rounded-xl p-3 text-[#374151] transition-colors hover:bg-[#E8EAFE] hover:text-[#4F46F5] ${className}`}
    >
      <LogOut size={24} strokeWidth={2} />
      <span>Logout</span>
    </button>
  );
}
