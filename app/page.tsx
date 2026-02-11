"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  const handleTest = () => {
    router.push("/test/inner");
  };

  return (
    <div className={styles.page}>
      {/* <button
        onClick={handleTest}
        onMouseEnter={() => router.prefetch("/test/inner")}
      >
        Test click
      </button> */}
      <Link href='/abc'>TEST!!!</Link>
      <p>Home</p>
    </div>
  );
}
