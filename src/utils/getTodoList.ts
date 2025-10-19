import { ToDo } from "@public/types/todoList";

export const getTodoList =  async (): Promise<ToDo[]> => {
    const res = await fetch('/api/todos');

    if (!res.ok) {
        throw new Error(`Failed to fetch todos: ${res.status}`);
    }

    const data = await res.json();

    return data;
}