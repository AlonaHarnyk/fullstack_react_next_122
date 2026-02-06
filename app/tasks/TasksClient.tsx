"use client";

import { fetchTasks } from "@/lib/tasks-service";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";

export default function TasksClient() {
  const [search, setSearch] = useState("");

  const { data: tasks} = useQuery({
    queryKey: ["tasks", { search }],
    queryFn: () => fetchTasks(search),
    refetchOnMount: false,
  });

  return (
    <>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      {tasks && tasks.length > 0 && (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <p>{task.text}</p>
              <button>Delete</button>
              <Link href={`/tasks/${task.id}`}>View Details</Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
