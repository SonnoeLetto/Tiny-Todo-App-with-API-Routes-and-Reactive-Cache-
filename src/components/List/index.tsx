'use client';

import { useQuery } from "@public/hooks/useQuery";
import { ToDo } from "@public/types/todoList";
import { getTodoList } from "@public/utils/getTodoList";

export const List = () => {
    const { data: todos, isLoading, error } = useQuery<ToDo[]>("todos", getTodoList);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;


    
    return (
        <ul>
          {todos?.map(todo => (
            <li key={todo.id}>{todo.title}</li>
          ))}
        </ul>
      );
}