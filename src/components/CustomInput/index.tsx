import { capitalizeFirstLetter } from '@public/utils/capitalizeFirstLetter';
import './styles.scss';
import { InputHTMLAttributes } from 'react';

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
    text: string
  }

export const CustomInput = ({text, ...props}: CustomInputProps) => {
    return (
        <div className="form__group field">
            <input {...props} type="input" className="form__field" placeholder={text} id={text} required />
            <label htmlFor={text}  className="form__label">{capitalizeFirstLetter(text)}</label>
        </div>
    )
}