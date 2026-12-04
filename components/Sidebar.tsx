"use client";

import {
  ClipboardCheck,
  House,
  CircleCheck,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "My Todos",
      href: "/home",
      icon: House,
    },
    {
      name: "Completed",
      href: "/completed",
      icon: CircleCheck,
    },
    {
      name: "Profile",
      href: "/profile",
      icon: UserRound,
    },
  ];

  return (
    <aside className="flex h-full flex-col border-r border-[#E5E7EB] bg-[#F5F6FC] p-6">
      <Link href="/home" className="mb-12 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F46F5] text-white">
          <ClipboardCheck size={28} strokeWidth={2.5} />
        </div>

        <span className="text-2xl font-bold text-[#111827]">TodoApp</span>
      </Link>

      <nav className="flex flex-col gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl p-3 transition-colors ${
                isActive
                  ? "bg-[#E8EAFE] text-[#4F46F5] font-medium"
                  : "text-[#374151] hover:bg-[#E8EAFE] hover:text-[#4F46F5]"
              }`}
            >
              <Icon size={24} strokeWidth={2} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <LogoutButton className="mt-auto" />
    </aside>
  );
}
