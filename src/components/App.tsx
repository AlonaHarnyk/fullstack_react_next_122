import { useState } from "react";
import ClickCounter from "./ClickCounter";
import CountDisplay from "./CountDisplay";
import TagWidget from "./TagWidget";
import Dates from "./Dates";

export default function App() {
  const [clicks, setClick] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setClick(clicks + 1);
  };

  const toggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button onClick={toggle}>{isOpen ? "Hide" : "Show"}</button>
      {isOpen && (
        <>
          <CountDisplay clicks={clicks} />
          <ClickCounter onUpdate={handleClick} />
          <ClickCounter onUpdate={handleClick} />
          <ClickCounter onUpdate={handleClick} />
        </>
      )}
      <TagWidget />
      <Dates/>
    </>
  );
}
