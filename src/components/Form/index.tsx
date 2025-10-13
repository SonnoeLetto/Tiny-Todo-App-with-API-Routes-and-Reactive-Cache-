'use client'
import { CustomInput } from "@components/CustomInput";
import './styles.scss';
import { useState } from "react";

export const Form = () => {
    const [value, setValue] = useState('')
    return (        
        <form  className='form' action="POST" >
            <CustomInput value={value} />
        </form>
    )
}