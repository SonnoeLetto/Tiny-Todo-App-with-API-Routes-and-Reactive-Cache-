'use client'
import { CustomInput } from "@components/CustomInput";
import './styles.scss';
import { FormEvent, useState } from "react";

export const Form = () => {
    const [value, setValue] = useState('');

    const onSubmut = async(e: FormEvent<HTMLFormElement>) => { 
        e.preventDefault();
        if (value.length < 0) {
            console.log('Empty')
            return;
        };

        const res = await fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: value }),
        })

        const data = await res.json();
        console.log('Created todo:', data )

        setValue('');
      }

    return (        
        <form  className='form' action="POST"  onSubmit={onSubmut}>
            <CustomInput text='Text' onChange={(e) => setValue(e.target.value)} value={value}/>
            <button type="submit">Send</button>
        </form>
    )
}