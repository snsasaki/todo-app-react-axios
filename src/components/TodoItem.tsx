import { useState } from "react";
import { todoApi } from "../api/todos";
import { TodoEditForm } from "./TodoEditForm";
import type { Todo } from "../types/todo";

type TodoItemProps = {
  todo: Todo;
  onUpdated: (todo: Todo) => void;
  onDeleted: (id: number) => void;
};

export function TodoItem({ todo, onUpdated, onDeleted }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`"${todo.title}" を削除しますか？`)) return; // ブラウザ標準の確認ダイアログ
    try {
      await todoApi.delete(todo.id);
      onDeleted(todo.id);
    } catch {
      alert("削除に失敗しました");
    }
  };

  const handleUpdated = (updated: Todo) => {
    onUpdated(updated);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li>
        <TodoEditForm
          todo={todo}
          onUpdated={handleUpdated}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    );
  }

  return (
    <li>
      <span style={{ textDecoration: todo.is_done ? "line-through" : "none" }}>
        <strong>{todo.title}</strong> - {todo.body}
      </span>
      <button onClick={() => setIsEditing(true)}>編集</button>
      <button onClick={handleDelete}>削除</button>
    </li>
  );
}
