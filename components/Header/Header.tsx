"use client";

import { logout } from "@/lib/clientApi";
import { useAuthStore } from "@/stores/authStore";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AppHeader() {
  const router = useRouter();
  const { isAuthenticated, user, clearIsAuthenticated } = useAuthStore();
  const handleLogout = async () => {
    await logout();
    clearIsAuthenticated();
    router.push("/sign-in");
  };

  return (
    <header>
      {isAuthenticated ? (
        <div>
          <p>{user?.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <ul>
          <li>
            <Link href="/sign-in">Login</Link>
          </li>
          <li>
            <Link href="/sign-up">Sign up</Link>
          </li>
        </ul>
      )}
    </header>
  );
}
