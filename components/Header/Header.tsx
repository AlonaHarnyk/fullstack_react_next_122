import Link from "next/link";

export default function AppHeader() {
  return (
    <header>
      <Link href="/profile">Profile</Link>
      <Link href="/about">About</Link>
      <Link href="/">Home</Link>
    </header>
  );
}
