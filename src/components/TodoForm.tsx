import { useState } from "react";
import { api } from "../lib/api";
import type { Todo } from "../types/todo";

type TodoFormProps = {
  onCreated: (todo: Todo) => void;
};

export function TodoForm({ onCreated }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault(); // フォームのデフォルト送信（ページリロード）を止める
    setIsSubmitting(true);

    try {
      const response = await api.post<{ data: Todo }>("/api/todo/create", {
        title,
        body,
      });
      onCreated(response.data.data);
      setTitle("");
      setBody("");
    } catch (e) {
      alert("Todo の作成に失敗しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>タイトル</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タイトルを入力..."
          required
        />
      </div>
      <div>
        <label>説明（任意）</label>
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="説明を入力..."
        />
      </div>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "送信中..." : "追加する"}
      </button>
    </form>
  );
}
