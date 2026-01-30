import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TaskList from "../TaskList/TaskList";
import Modal from "../Modal/Modal";
import TaskForm from "../TaskForm/TaskForm";
import { getTasks } from "../../services/taskService";
import css from "./App.module.css";
import SearchBox from "../SearchBox/SearchBox";
import { useDebouncedCallback } from "use-debounce";
import type { SortOrder } from "../../types/task";
import SortFilter from "../SortFilter/SortFilter";

const useToggle = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);

  const close = () => setIsOpen(false);

  return { isOpen, open, close };
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const debouncedSetSearchQuery = useDebouncedCallback(setSearchQuery, 300);

  const { data, isLoading } = useQuery({
    queryKey: ["tasks", searchQuery, sortOrder],
    queryFn: () => getTasks(searchQuery, sortOrder),
  });

  // const [isModalOpen, setIsModalOpen] = useState(false);

  // const openModal = () => setIsModalOpen(true);

  // const closeModal = () => setIsModalOpen(false);

  const { isOpen, open, close } = useToggle();

  return (
    <div className={css.container}>
      <header className={css.header}>
        <button className={css.createButton} onClick={open}>
          Create task
        </button>
      </header>
      {isLoading && <strong className={css.loading}>Loading tasks...</strong>}
      <SearchBox text={searchQuery} onSearch={debouncedSetSearchQuery} />
      <SortFilter order={sortOrder} onSort={setSortOrder} />
      {data && !isLoading && <TaskList tasks={data} />}
      {isOpen && (
        <Modal onClose={close}>
          <TaskForm onClose={close} />
        </Modal>
      )}
    </div>
  );
}
