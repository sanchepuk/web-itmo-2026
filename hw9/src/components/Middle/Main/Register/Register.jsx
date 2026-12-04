import React from 'react';
import Form from '../Form/Form';

const Register = ({users, createUser, setPage}) => {
    const validate = ({login, name}) => {
        if (!/^[a-z]{3,16}$/.test(login)) {
            return 'Login must contain 3 to 16 lowercase Latin letters'
        }
        if (users.some((user) => user.login === login)) {
            return 'Login is already in use'
        }
        if (name.trim().length < 1 || name.trim().length > 32) {
            return 'Name must contain 1 to 32 characters'
        }
        return null
    }

    const onRegister = ({login, name}) => {
        createUser({login, name: name.trim()})
        setPage('enter')
    }

    return (
        <Form name="register" title="Register"
              fields={[
                  {name: 'login', label: 'Login', autoComplete: 'username'},
                  {name: 'name', label: 'Name', autoComplete: 'name'}
              ]}
              validate={validate} onSubmit={onRegister}/>
    );
};

export default Register;