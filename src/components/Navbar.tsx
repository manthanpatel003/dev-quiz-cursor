"use client";

import { Button } from "@/components/ui/button";
import { CodeBracketIcon } from "@heroicons/react/24/outline";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <CodeBracketIcon className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                AI Learning
              </span>
            </Link>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-4">
            {status === "loading" ? (
              // Loading state
              <div className="animate-pulse flex space-x-4">
                <div className="h-9 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-9 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            ) : session ? (
              // Authenticated state
              <>
                <div className="hidden md:flex items-center space-x-4">
                  <Link href="/dashboard">
                    <Button
                      variant="ghost"
                      className="text-gray-700 dark:text-gray-300"
                    >
                      Dashboard
                    </Button>
                  </Link>
                  <Link href="/questions">
                    <Button
                      variant="ghost"
                      className="text-gray-700 dark:text-gray-300"
                    >
                      Questions
                    </Button>
                  </Link>
                  <Link href="/code-editor">
                    <Button
                      variant="ghost"
                      className="text-gray-700 dark:text-gray-300"
                    >
                      Code Editor
                    </Button>
                  </Link>
                </div>

                {/* User menu */}
                <div className="flex items-center space-x-3">
                  <div className="hidden md:block">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Welcome, {session.user?.name || "User"}
                    </span>
                  </div>
                  <Link href="/profile">
                    <Button variant="ghost" size="sm">
                      Profile
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSignOut}
                    className="text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20"
                  >
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              // Unauthenticated state
              <>
                <Link href="/auth/signin">
                  <Button
                    variant="ghost"
                    className="text-gray-700 dark:text-gray-300"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
