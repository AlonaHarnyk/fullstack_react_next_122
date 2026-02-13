import Link from "next/link";
import css from "./AppHeader.module.css";
import { fetchCategories } from "@/lib/products-api";

export default async function AppHeader() {
 const categories = await fetchCategories()


  return (
    <header className={css.header}>
      <ul className={css.nav}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href={`/products/${categories[0].slug}`}>Products</Link>
        </li>
      </ul>
    </header>
  );
}
