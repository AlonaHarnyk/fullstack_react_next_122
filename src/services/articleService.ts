import axios from "axios";
import type { Article } from "../types/articles";

// console.log(import.meta.env.VITE_API_TOKEN);

interface GetArticlesResponce {
  hits: Article[];
}

export const getArticles = async (topic: string): Promise<Article[]> => {
  const { data } = await axios.get<GetArticlesResponce>(
    `https://hn.algolia.com/api/v1/search?query=${topic}`
  );

  return data.hits;
};
