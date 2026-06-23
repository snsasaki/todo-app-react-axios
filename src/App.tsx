import { useEffect, useState } from "react";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import type { Todo } from "./types/todo";
import { api } from "./lib/api";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get<Todo[]>("/api/todo/list")
      .then((res) => setTodos(res.data))
      .finally(() => setIsLoading(false));
  }, []);

  const handleCreated = (newTodo: Todo) => {
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleDeleted = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div>
      <h1>Todo 管理</h1>
      <TodoForm onCreated={handleCreated} />
      <TodoList
        todos={todos}
        isLoading={isLoading}
        onDeleted={handleDeleted}
        onUpdated={}
      />
    </div>
  );
}

export default App;
