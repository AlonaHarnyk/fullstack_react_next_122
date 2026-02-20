"use client";

import { fetchSingleTask } from "@/lib/tasks-service";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export default function SingleTaskClient() {
  const { taskId } = useParams<{ taskId: string }>();

  const { data } = useQuery({
    queryKey: ["task", taskId],
    queryFn: () => fetchSingleTask(taskId),
    refetchOnMount: false,
  });

  return (
    <>
      <p>{data?.text}</p>
      <p>Completed: {data?.completed.toString()}</p>
    </>
  );
}
