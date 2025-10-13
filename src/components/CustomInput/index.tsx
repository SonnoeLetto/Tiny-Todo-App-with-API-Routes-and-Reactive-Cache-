import { capitalizeFirstLetter } from '@public/utils/capitalizeFirstLetter';
import './styles.scss';


export const CustomInput = ({value} : {value: string}) => {
    return (
        <div className="form__group field">
            <input type="input" className="form__field" placeholder={value} id={value} required />
            <label htmlFor={value} className="form__label">{capitalizeFirstLetter(value)}</label>
        </div>
    )
}