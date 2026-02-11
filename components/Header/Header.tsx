import Link from "next/link";

export default function AppHeader() {
  return (
    <header>
      <ul>
        <li>
          {" "}
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/inbox">Inbox</Link>
        </li>
      </ul>
    </header>
  );
}
