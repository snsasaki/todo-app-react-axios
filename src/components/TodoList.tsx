import type { Todo } from "../types/todo";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  isLoading: boolean;
  onDeleted: (id: number) => void;
  onUpdated: (todo: Todo) => void;
};

export function TodoList({
  todos,
  isLoading,
  onDeleted,
  onUpdated,
}: TodoListProps) {
  if (isLoading) return <p>読み込み中...</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDeleted={onDeleted}
          onUpdated={onUpdated}
        />
      ))}
    </ul>
  );
}
