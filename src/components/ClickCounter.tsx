/**
 * - Зберігає стан count
 * - Збільшує поточне значення count при onClick
 * - Рендериться у App
 */

import { useState } from "react";

// import { useState } from "react";

interface ClickCounterProps {
  onUpdate: () => void;
}

export default function ClickCounter({ onUpdate }: ClickCounterProps) {
  const [clicks, setClick] = useState(0);

  const handleClick = () => {
    setClick(clicks + 1)
    onUpdate()
  }

  return <button onClick={handleClick}>Clicks: {clicks}</button>;
}
