import React from 'react';
import {useHandle} from '../../../../App';

const Section = ({post, openPost}) => {
    const onViewAll = useHandle(() => openPost(post.id))

    return (
        <section>
            <div className="header">
                {post.title}
            </div>
            <div className="body">
                {post.text}
            </div>
            <div className="footer">
                <a href="#" onClick={onViewAll}>View all</a>
            </div>
        </section>
    );
};

export default Section;