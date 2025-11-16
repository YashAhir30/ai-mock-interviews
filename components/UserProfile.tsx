"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signOut } from "@/lib/actions/auth.action";
import { useRouter } from "next/navigation";

interface UserProfileProps {
  userName: string;
  userEmail: string;
}

export default function UserProfile({ userName, userEmail }: UserProfileProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push("/sign-in");
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  const firstLetter = userName.charAt(0).toUpperCase();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-primary-200 to-primary hover:shadow-glow transition-all duration-300"
        title={userName}
      >
        <span className="text-sm font-bold text-black">{firstLetter}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-dark-200 rounded-lg shadow-lg border border-primary-200/20 glass-effect z-50">
          <div className="p-4 border-b border-primary-200/20">
            <p className="text-sm font-semibold text-white">{userName}</p>
            <p className="text-xs text-secondary-light">{userEmail}</p>
          </div>

          <div className="p-2">
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-sm text-secondary-light hover:bg-primary-200/10 rounded transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
            <button
              onClick={handleSignOut}
              className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-400/10 rounded transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
}
