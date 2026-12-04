import React from 'react';
import {useHandle} from '../../../App';

const Navigation = ({user, setPage}) => {
    const onHome = useHandle(() => setPage('index'))
    const onUsers = useHandle(() => setPage('users'))
    const onWritePost = useHandle(() => setPage('writePost'))

    return (
        <nav>
            <ul>
                <li>
                    <a href="" onClick={onHome}>Home</a>
                </li>
                <li><a href="" onClick={onUsers}>Users</a></li>
                {user
                    ?
                    <li>
                        <a href="" onClick={onWritePost}>
                            Write Post
                        </a>
                    </li>
                    : null
                }
                <li><a href="">Posts</a></li>
            </ul>
        </nav>
    );
};

export default Navigation;