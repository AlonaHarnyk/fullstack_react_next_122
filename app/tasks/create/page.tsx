"use client";

import { createTask } from "@/lib/tasks-service";
import { useTaskStore } from "@/stores/taskStore";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export default function CreateTask() {
  const router = useRouter();
  const { task, setTask, deleteTask } = useTaskStore();

  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      deleteTask();
      router.push("/tasks");
    },
  });

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate(task);
  };
    

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={task.text}
          type="text"
          name="text"
          placeholder="Task text.."
          onChange={(e) => setTask({ text: e.target.value })}
        />
        <button>Create</button>
        <button type="button" onClick={() => router.push("/tasks")}>
          Cancel
        </button>
      </form>
    </div>
  );
}
