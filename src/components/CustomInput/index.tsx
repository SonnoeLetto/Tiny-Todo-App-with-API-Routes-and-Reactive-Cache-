import { capitalizeFirstLetter } from '@public/utils/capitalizeFirstLetter';
import './styles.scss';
import { InputHTMLAttributes } from 'react';

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
    value: string
  }

export const CustomInput = ({value, ...props}: CustomInputProps) => {
    return (
        <div className="form__group field">
            <input {...props} type="input" className="form__field" placeholder={value} id={value} required />
            <label htmlFor={value}  className="form__label">{capitalizeFirstLetter(value)}</label>
        </div>
    )
}