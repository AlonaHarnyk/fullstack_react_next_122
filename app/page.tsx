import ClickMe from "@/components/ClickMe";
import styles from "./page.module.css";

export default function Home() {

  return (
      <div className={styles.page}>
      <p>Home</p>
      <ClickMe/>
    </div>
  );
}
