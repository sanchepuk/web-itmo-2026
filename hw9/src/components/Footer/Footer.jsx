import React from 'react';

const Footer = ({userCount, postCount}) => {
    return (
        <footer>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
            <div>Registered users: {userCount}, posts: {postCount}</div>
        </footer>
    );
};

export default Footer;