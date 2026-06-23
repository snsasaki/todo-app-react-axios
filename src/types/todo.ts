export type Todo = {
  id: number;
  title: string;
  body: string;
  is_done: boolean;
  created_at: string;
  updated_at: string;
};

export type CreateTodoInput = {
  title: string;
  body: string;
};

export type UpdateTodoInput = {
  title: string;
  body: string;
  is_done: boolean;
};
