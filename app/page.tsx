import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main>
        <h1>Home page</h1>
        <Image src="/cat.jpg" alt="cat" width={940} height={640} />
      </main>
    </div>
  );
}
