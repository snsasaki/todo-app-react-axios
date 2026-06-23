import { api } from "../lib/api";
import type { Todo, CreateTodoInput, UpdateTodoInput } from "../types/todo";

export const todoApi = {
  getAll: async (): Promise<Todo[]> => {
    const response = await api.get<{ data: Todo[] }>("/api/todo/list");
    return response.data.data;
  },

  create: async (input: CreateTodoInput): Promise<Todo> => {
    const response = await api.post<{ data: Todo }>("/api/todo/create", input);
    return response.data.data;
  },

  update: async (id: number, input: UpdateTodoInput): Promise<Todo> => {
    const response = await api.put<{ data: Todo }>(
      `/api/todo/update/${id}`,
      input,
    );
    return response.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/todos/${id}`);
  },
};
