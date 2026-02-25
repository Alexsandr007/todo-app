export interface UserPayload {
  id: number;
  email: string;
}

export interface TodoInput {
  title: string;
  completed?: boolean;
}