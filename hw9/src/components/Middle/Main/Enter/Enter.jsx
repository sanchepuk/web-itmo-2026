import React, {useCallback} from 'react';
import Form from '../Form/Form';

const Enter = ({users, setUser, setPage}) => {
    const validate = ({login, password}) => {
        if (login.trim().length === 0 || password.length === 0) {
            return 'Password or login could not be empty'
        }
        if (!users.some((user) => user.login === login)) {
            return 'Wrong login or password'
        }
        return null
    }

    const onEnter = useCallback(({login}) => {
        setUser(users.find((user) => user.login === login))
        setPage('index')
    }, [setPage, setUser, users])

    return (
        <Form name="enter" title="Enter"
              fields={[
                  {name: 'login', label: 'Login'},
                  {name: 'password', label: 'Password', type: 'password'}
              ]}
              validate={validate} onSubmit={onEnter}/>
    );
};

export default Enter;