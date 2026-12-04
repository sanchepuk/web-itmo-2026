import React from 'react';
import {useHandle} from '../../../../App';

const Article = ({post, commentCount, openPost}) => {
    const followPost = useHandle(() => openPost(post.id))

    return (
        <article>
            <div className="title">
                <a href="#" onClick={followPost}>{post.title}</a>
            </div>
            <div className="body">{post.text}</div>
            <div className="footer">
                <div className="right">
                    <a href="#" onClick={followPost}>Comments: {commentCount}</a>
                </div>
            </div>
        </article>
    );
};

export default Article;
