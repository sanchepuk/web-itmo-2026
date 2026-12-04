import React, {useRef, useState} from 'react';
import {useHandle} from '../../../../App';

const Form = ({name, title, fields, validate, onSubmit}) => {
    const formRef = useRef(null)
    const [error, setError] = useState(null)

    const handleSubmit = useHandle(() => {
        const values = Object.fromEntries(new FormData(formRef.current))
        const error = validate(values)
        setError(error)
        if (!error) {
            onSubmit(values)
        }
    })

    return (
        <div className={`${name} form-box`}>
            <div className="header">{title}</div>
            <div className="body">
                <form ref={formRef} onSubmit={handleSubmit}>
                    {fields.map(({name, label, type, autoComplete}, index) => (
                        <div className="field" key={name}>
                            <div className="name"><label htmlFor={name}>{label}</label></div>
                            <div className="value">
                                <input id={name} name={name} type={type} autoComplete={autoComplete}
                                       autoFocus={index === 0} onChange={() => setError(null)}/>
                            </div>
                        </div>
                    ))}
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value={title}/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Form;
