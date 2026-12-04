import React, {useRef, useState} from 'react';
import Article from './Article';
import {useHandle} from '../../../../App'

const Post = ({post, comments, users, user, createComment, setPage, openPost}) => {
    const textInputRef = useRef(null)
    const [error, setError] = useState(null)
    const onEnter = useHandle(() => setPage('enter'))

    const onComment = () => {
        const text = textInputRef.current.value.trim()
        if (text.length === 0) {
            setError('Comment can not be empty')
            return
        }
        createComment(text)
        textInputRef.current.value = ''
        setError(null)
    }
    const onCommentSubmit = useHandle(onComment)

    return (
        <div className="post">
            <Article post={post} commentCount={comments.length} openPost={openPost}/>
            <section className="comments">
                <h2>Comments</h2>
                {comments.length === 0 && <p>No comments yet.</p>}
                {comments.map((comment) => {
                    const author = users.find((user) => user.id === comment.userId)
                    return (
                        <div className="comment" key={comment.id}>
                            <div className="information">{author.name} ({author.login})</div>
                            <div className="text">{comment.text}</div>
                        </div>
                    )
                })}
            </section>
            {user ? (
                <div className="form">
                    <div className="header">Write Comment</div>
                    <form onSubmit={onCommentSubmit}>
                        <div className="field">
                            <div className="name"><label htmlFor="comment">Text</label></div>
                            <div className="value">
                                <textarea id="comment" name="text" ref={textInputRef}
                                          onChange={() => setError(null)}/>
                            </div>
                        </div>
                        {error && <div className="error" role="alert">{error}</div>}
                        <div className="button-field"><input type="submit" value="Write Comment"/></div>
                    </form>
                </div>
            ) : (
                <p><a href="#" onClick={onEnter}>Enter</a> to write a comment.</p>
            )}
        </div>
    );
};

export default Post;
