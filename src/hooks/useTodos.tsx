import { useEffect, useState } from "react";
import { todoApi } from "../api/todos";
import type { Todo } from "../types/todo";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    todoApi
      .getAll()
      .then(setTodos)
      .catch(() => setError("Todoの取得に失敗しました"))
      .finally(() => setIsLoading(false));
  }, []);

  const addTodo = (todo: Todo) => {
    setTodos((prev) => [todo, ...prev]);
  };

  const updateTodo = (updated: Todo) => {
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const removeTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return { todos, isLoading, error, addTodo, updateTodo, removeTodo };
}
