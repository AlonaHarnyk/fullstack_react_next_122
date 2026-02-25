import axios from "axios";

export const nextServer = axios.create({
  baseURL: "http://localhost:3000/api",
});

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export const fetchTasks = async () => {
  const { data } = await nextServer.get<Task[]>("/tasks", {
    params: {
      test: "test",
    },
  });
  return data;
};

export const fetchSingleTask = async (id: Task["id"]) => {
  const { data } = await nextServer.get<Task>(`/tasks/${id}`);
  return data;
};

interface TaskData {
  text: string;
}

export const createTask = async (taskData: TaskData) => {
  const { data } = await nextServer.post<Task>("/tasks", taskData);
  return data;
};
