"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import ProfileInfo from "@/components/ProfileInfo";
import { AlertCircle, Loader2 } from "lucide-react";

interface UserProfile {
  username: string;
  email: string;
  createdAt: string;
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    if (status === "authenticated" && session?.user) {
      if (mounted) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setProfile({
          username: session.user.username || "User",
          email: session.user.email || "",
          createdAt: new Date().toISOString(),
        });
      }
    } else if (status === "unauthenticated") {
      if (mounted) {
        setError("Please sign in to view your profile");
      }
    }
    return () => {
      mounted = false;
    };
  }, [session, status]);

  if (status === "loading") {
    return (
      <div className="flex-1 p-8 bg-[#F3F5FB] flex items-center justify-center">
        <Loader2 size={32} strokeWidth={2} className="text-[#4F46F5] animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 p-8 bg-[#F3F5FB]">
      <div className="max-w-xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Profile</h1>
          <p className="text-[#6B7280] mt-1">Manage your account settings</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            <AlertCircle size={20} strokeWidth={2} className="flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Profile Info */}
        {profile && <ProfileInfo {...profile} />}
      </div>
    </div>
  );
}