'use client';

import { selectLang, useLangStore } from "@/stores/langStore";

export default function Home() {
  const lang = useLangStore(selectLang);


  return (
    <div>
      <p>Welcome to tasks app!</p>
      <p>Current language: {lang}</p>
    </div>
  );
}
