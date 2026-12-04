import React from 'react';
import {useHandle} from '../../../App';

const EnterOrRegister = ({user, setUser, setPage}) => {
    const onLogout = useHandle(() => setUser(null))
    const onEnter = useHandle(() => setPage('enter'))
    const onRegister = useHandle(() => setPage('register'))

    return (
        <div className="enter-or-register-box">
            {user
                ?
                <>
                    <span>{user.name} ({user.login})</span>
                    <a href="#" onClick={onLogout}>
                        Logout
                    </a>
                </>
                :
                <>
                    <a href="" onClick={onEnter}>Enter</a>
                    <a href="" onClick={onRegister}>Register</a>
                </>
            }
        </div>
    );
};

export default EnterOrRegister;