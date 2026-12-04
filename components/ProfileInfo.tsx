"use client";

import { Mail, User, Calendar, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

interface ProfileInfoProps {
  username: string;
  email: string;
  createdAt: string;
}

export default function ProfileInfo({ username, email, createdAt }: ProfileInfoProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="text-center">
        <div className="mx-auto w-24 h-24 rounded-full bg-[#E8EAFE] flex items-center justify-center mb-4">
          <User size={48} strokeWidth={1.5} className="text-[#4F46F5]" />
        </div>
        <h1 className="text-2xl font-bold text-[#111827]">{username}</h1>
        <p className="text-[#6B7280] mt-1">Member since {formatDate(createdAt)}</p>
      </div>

      {/* Profile Details */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E7EB]">
          <h2 className="text-lg font-semibold text-[#111827]">Account Information</h2>
        </div>
        <div className="divide-y divide-[#E5E7EB]">
          <div className="px-6 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#E8EAFE] flex items-center justify-center flex-shrink-0">
              <User size={20} strokeWidth={2} className="text-[#4F46F5]" />
            </div>
            <div>
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">Username</p>
              <p className="text-[#111827] font-medium">{username}</p>
            </div>
          </div>
          <div className="px-6 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#E8EAFE] flex items-center justify-center flex-shrink-0">
              <Mail size={20} strokeWidth={2} className="text-[#4F46F5]" />
            </div>
            <div>
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">Email</p>
              <p className="text-[#111827] font-medium">{email}</p>
            </div>
          </div>
          <div className="px-6 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#E8EAFE] flex items-center justify-center flex-shrink-0">
              <Calendar size={20} strokeWidth={2} className="text-[#4F46F5]" />
            </div>
            <div>
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">Joined</p>
              <p className="text-[#111827] font-medium">{formatDate(createdAt)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sign Out Button */}
      <button
        onClick={() => signOut({ callbackUrl: "/signin" })}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#E5E7EB] text-[#374151] font-medium hover:bg-[#F3F5FB] hover:border-[#E5E7EB] transition-colors"
      >
        <LogOut size={20} strokeWidth={2} />
        <span>Sign Out</span>
      </button>
    </div>
  );
}