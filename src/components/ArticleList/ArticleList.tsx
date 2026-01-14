import type { Article } from "../../types/articles";
import css from "./ArticleList.module.css";

interface ArticleListProps {
  items: Article[]
}

export default function ArticleList({ items }: ArticleListProps) {
  return (
    <ul className={css.list}>
      {items.map((item) => (
        <li key={item.objectID}>
          <a className={css.link} href={item.url}>
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
