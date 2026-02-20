"use client";

import { selectChangeLang, selectLang, useLangStore } from "@/stores/langStore";
import Link from "next/link";

export default function AppHeader() {
  // const { lang, changeLang } = useLangStore();

  const lang = useLangStore(selectLang);
  const changeLang = useLangStore(selectChangeLang);

  return (
    <header>
      <ul style={{ display: "flex", gap: 12, listStyleType: "none" }}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/tasks">Tasks</Link>
        </li>
      </ul>

      <select value={lang} onChange={(e) => changeLang(e.target.value)}>
        <option value="en">EN</option>
        <option value="uk">UK</option>
        <option value="pl">PL</option>
      </select>
    </header>
  );
}
