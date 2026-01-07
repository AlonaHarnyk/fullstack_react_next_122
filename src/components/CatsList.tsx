import CatInfo from "./CatInfo/CatInfo";
import { Cat } from "../types";

interface CatsListProps {
    cats: Cat[]
}

export default function CatsList({cats}: CatsListProps) {
  return (
    <ul>
      {cats.map((cat) => (
        <li key={cat.id}>
          <CatInfo cat={cat} />
        </li>
      ))}
    </ul>
  );
}
