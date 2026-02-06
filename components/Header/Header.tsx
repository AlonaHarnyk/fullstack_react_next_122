import Link from "next/link";

export default function AppHeader() {
  return (
    <header>
      <Link href="/">Home</Link>
      <Link href="/posts">Posts</Link>
      <Link href="/tasks">Tasks</Link>
    </header>
  );
}
