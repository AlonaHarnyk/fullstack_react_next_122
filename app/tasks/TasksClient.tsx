"use client";

import { fetchTasks } from "@/lib/tasks-service";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

export default function TasksClient() {
  const { data: tasks } = useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
    refetchOnMount: false,
  });

  return (
    <>
      {tasks && tasks.length > 0 && (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <p>{task.text}</p>
              <Link href={`/tasks/${task.id}`}>View Details</Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
