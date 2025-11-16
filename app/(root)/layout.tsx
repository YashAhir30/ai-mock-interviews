import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

import { redirect } from "next/navigation";
import { isAuthenticated, getCurrentUser } from "@/lib/actions/auth.action";
import UserProfile from "@/components/UserProfile";

const Layout = async ({ children }: { children: ReactNode }) => {
  const isUserAuthenticated = await isAuthenticated();
  if (!isUserAuthenticated) redirect("/sign-in");

  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="min-h-screen bg-background-primary">
      <nav className="fixed top-0 w-full z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Image
                  src="/logo.svg"
                  alt="PrepWise Logo"
                  width={38}
                  height={32}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h2 className="text-2xl font-bold gradient-text">PrepWise</h2>
            </Link>

            <div className="flex items-center gap-4">
              <Link
                href="/practice"
                className="glass-effect px-4 py-2 rounded-full hover:shadow-glow transition-all duration-300"
              >
                Practice
              </Link>
              <Link
                href="/dashboard"
                className="glass-effect px-4 py-2 rounded-full hover:shadow-glow transition-all duration-300"
              >
                Dashboard
              </Link>
              <UserProfile
                userName={user?.name || "User"}
                userEmail={user?.email || ""}
              />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20 min-h-screen">{children}</main>
    </div>
  );
};

export default Layout;
