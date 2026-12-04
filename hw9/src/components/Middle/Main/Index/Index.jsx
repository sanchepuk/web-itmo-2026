import React from 'react';
import Article from '../Post/Article';

const Index = ({posts, comments, openPost}) => {
    return (
        <div>
            {[...posts].sort((a, b) => b.id - a.id).map((post) => (
                <Article key={post.id} post={post}
                         commentCount={comments.filter((comment) => comment.postId === post.id).length}
                         openPost={openPost}/>
            ))}
        </div>
    );
};

export default Index;