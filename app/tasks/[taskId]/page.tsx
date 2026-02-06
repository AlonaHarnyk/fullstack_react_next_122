import { fetchSingleTask } from "@/lib/tasks-service";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import SingleTaskClient from "./SingleTaskClient";

interface SingleTaskProps {
  params: Promise<{ taskId: string }>;
}

export default async function SingleTask({ params }: SingleTaskProps) {
  const { taskId } = await params;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["task", taskId],
    queryFn: () => fetchSingleTask(taskId),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <SingleTaskClient />
    </HydrationBoundary>
  );
}
