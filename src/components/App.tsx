// import OrderForm from "./OrderForm/OrderForm";

import SearchForm from "./SearchForm/SearchForm";
import ArticleList from "./ArticleList/ArticleList";
import { useState } from "react";
import type { Article } from "../types/articles";
import { getArticles } from "../services/articleService";

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsloading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSearch = async (topic: string) => {
    try {
      setIsError(false);
      setIsloading(true);
      const newArticles = await getArticles(topic);
      setArticles(newArticles);
    } catch {
      setIsError(true);
    } finally {
      setIsloading(false);
    }
  };

  return (
    <>
      <h1>Forms and HTTP requests</h1>
      {/* <OrderForm /> */}
      <SearchForm onSearch={handleSearch} />
      {isLoading && <h1>Loading...</h1>}
      {isError && <h1>Whoops! Something went wrong...</h1>}
      {articles.length > 0 && <ArticleList items={articles} />}
    </>
  );
}
