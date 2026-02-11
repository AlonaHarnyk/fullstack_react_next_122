"use client";

import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <strong>
      Page does not exists.
      <button onClick={() => router.replace("/")}>Go back!</button>
    </strong>
  );
}
