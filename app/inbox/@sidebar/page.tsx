import Link from "next/link";

export default async function Sidebar() {
  await new Promise((r) => setTimeout(r, 2000));
  return (
    <ul>
      <li>
        <Link href="/inbox/settings">Settings</Link>
      </li>
      <li>
        <Link href="/inbox/filters">Filters</Link>
      </li>
      <li>
        <Link href="/inbox/folders">Folders</Link>
      </li>
    </ul>
  );
}
