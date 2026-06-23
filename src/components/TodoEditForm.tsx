import { useForm } from "react-hook-form";
import axios from "axios";
import { todoApi } from "../api/todos";
import type { Todo, UpdateTodoInput } from "../types/todo";

type LaravelValidationError = {
  message: string;
  errors: Record<string, string[]>;
};

type TodoEditFormProps = {
  todo: Todo;
  onUpdated: (todo: Todo) => void;
  onCancel: () => void;
};

export function TodoEditForm({ todo, onUpdated, onCancel }: TodoEditFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UpdateTodoInput>({
    defaultValues: {
      title: todo.title,
      body: todo.body,
      is_done: todo.is_done,
    },
  });

  const onSubmit = async (data: UpdateTodoInput) => {
    try {
      const updated = await todoApi.update(todo.id, data);
      onUpdated(updated);
    } catch (e) {
      if (axios.isAxiosError(e) && e.response?.status === 422) {
        const body = e.response.data as LaravelValidationError;
        Object.entries(body.errors).forEach(([field, messages]) => {
          setError(field as keyof UpdateTodoInput, {
            type: "server",
            message: messages[0],
          });
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>タイトル</label>
        <input
          {...register("title", { required: "タイトルを入力してください" })}
        />
        {errors.title && <p style={{ color: "red" }}>{errors.title.message}</p>}
      </div>

      <div>
        <label>説明</label>
        <textarea
          {...register("body", { required: "説明を入力してください" })}
        />
        {errors.body && <p style={{ color: "red" }}>{errors.body.message}</p>}
      </div>

      <div>
        <label>
          <input type="checkbox" {...register("is_done")} />
          完了
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "保存中..." : "保存"}
      </button>
      <button type="button" onClick={onCancel}>
        キャンセル
      </button>
    </form>
  );
}
