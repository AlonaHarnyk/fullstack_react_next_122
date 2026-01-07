import { Cat } from "../../types";
import clsx from 'clsx'

import styles from './CatInfo.module.css'

interface CatInfoProps {
  cat: Cat;
}

export default function CatInfo({ cat: { name, age, image, available } }: CatInfoProps) {
  
  const cardStyles = clsx(styles.card, available ? styles.available : styles.taken )
  
  return (
    <div className={cardStyles}>
      <img src={image} alt={name} width={80} />
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}
