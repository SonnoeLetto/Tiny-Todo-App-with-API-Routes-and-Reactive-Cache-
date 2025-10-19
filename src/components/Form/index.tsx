'use client'
import { CustomInput } from "@components/CustomInput";
import './styles.scss';
import { FormEvent, useState } from "react";
import { globalCache } from "@public/state/cache";
import { ToDo } from "@public/types/todoList";

export const Form = () => {
    const [value, setValue] = useState('');

    const onSubmit = async(e: FormEvent<HTMLFormElement>) => { 
        e.preventDefault();
        if (value.trim().length === 0) {
            console.log('Empty')
            return;
        };

        const res = await fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: value }),
        })

        const newTodo : ToDo = await res.json();
        console.log('Created todo:', newTodo )

        const currentTodos = globalCache.get<ToDo[]>("todos") ?? [];
        globalCache.set("todos", [...currentTodos, newTodo]);

        setValue('');
      }

    return (        
        <form  className='form' action="POST"  onSubmit={onSubmit}>
            <CustomInput text='Text' onChange={(e) => setValue(e.target.value)} value={value}/>
            <button type="submit">Send</button>
        </form>
    )
}