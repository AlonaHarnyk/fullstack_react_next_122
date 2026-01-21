// import SwapiExample from "./SwapiExample";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchArticles } from "../services/articleService";
import ArticleList from "./ArticleList";
import SearchForm from "./SearchForm";
import { useState } from "react";
import ReactPaginate from "react-paginate";
import css from "./App.module.css";

export default function App() {
  const [topic, setTopic] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["articles", topic, currentPage],
    queryFn: () => fetchArticles(topic, currentPage),
    enabled: topic.trim().length > 0,
    placeholderData: keepPreviousData
  });

  const handleSubmit = (newTopic: string) => {
    setTopic(newTopic);
    setCurrentPage(1);
  };

  return (
    <>
      <h1>TanStack Query</h1>
      {isLoading && <strong>Loading...</strong>}
      {isError && <strong>Error!!!</strong>}
      <SearchForm onSubmit={handleSubmit} />
      <ReactPaginate
        breakLabel="..."
        nextLabel=">"
        previousLabel="<"
        onPageChange={({ selected }) => setCurrentPage(selected + 1)}
        pageRangeDisplayed={7}
        marginPagesDisplayed={3}
        pageCount={data?.nbPages ?? 0}
        renderOnZeroPageCount={null}
        containerClassName={css.pagination}
        activeClassName={css.active}
        forcePage={currentPage - 1}
      />
      {data && data.hits.length > 0 && <ArticleList items={data.hits} />}
      {/* <SwapiExample/> */}
    </>
  );
}

// import { useState } from "react";

// export default function App() {
//   const [clicks, setClick] = useState(0);

//   const handleClick = () => {
//     // setClick(clicks + 1 );
//     // setClick(clicks + 1);
//     setClick((prevState) => prevState + 1);
//     setClick((prevState) => prevState + 1);
//   };

//   return (
//     <>
//       <button onClick={handleClick}>{clicks}</button>
//     </>
//   );
// }
