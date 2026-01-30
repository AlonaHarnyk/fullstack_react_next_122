import css from "./SearchBox.module.css";

interface SearchBoxProps {
  text: string;
  onSearch: (newSearchQuery: string) => void;
}

export default function SearchBox({ text, onSearch }: SearchBoxProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    onSearch(e.target.value);

  return (
    <input
      type="text"
      defaultValue={text}
      className={css.searchInput}
      onChange={handleChange}
    />
  );
}
