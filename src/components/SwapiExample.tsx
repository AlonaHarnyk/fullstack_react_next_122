import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchPerson } from "../services/swapiService";

export default function SwapiExample() {
  const [count, setCount] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["character", count],
    queryFn: () => fetchPerson(count),
    retry: 1,
    enabled: count > 0,
    refetchOnWindowFocus: false,
    // staleTime: 5000,
    // gcTime: 10000
  });

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Fetch next character with ID {count}
      </button>
      {isLoading && <strong>Loading...</strong>}
      {isError && <strong>Error!!!</strong>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}
