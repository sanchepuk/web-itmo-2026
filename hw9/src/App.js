import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Register from "./components/Middle/Main/Register/Register";
import User from "./components/Middle/Main/User/User";
import Post from "./components/Middle/Main/Post/Post";


export function useHandle(func) {
    return (event) => {
        event.preventDefault()
        func()
    }
}

function App({users: usersData, postsData, commentsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [users, setUsers] = useState(usersData)
    const [posts, setPosts] = useState(postsData)
    const [comments, setComments] = useState(commentsData)
    const [postId, setPostId] = useState(null)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId}]
        })
    }, [])

    const createUser = useCallback((newUser) => {
        setUsers((users) => {
            const id = Math.max(0, ...users.map((user) => user.id)) + 1
            return [...users, {...newUser, id}]
        })
    }, [])

    const createComment = useCallback((text) => {
        setComments((comments) => {
            const id = Math.max(0, ...comments.map((comment) => comment.id)) + 1
            return [...comments, {id, postId, userId: user.id, text}]
        })
    }, [postId, user])

    const openPost = useCallback((id) => {
        setPostId(id)
        setPage('post')
    }, [])



    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} comments={comments} openPost={openPost}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} createUser={createUser} setPage={setPage}/>)
            case 'users':
                return (<User users={users}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'post':
                return (<Post key={postId} post={posts.find((post) => post.id === postId)}
                              comments={comments.filter((comment) => comment.postId === postId)}
                              users={users} user={user} createComment={createComment} setPage={setPage}
                              openPost={openPost}/>)
        }
    }, [posts, comments, openPost, users, createUser, createPost, postId, user, createComment])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                openPost={openPost}
                page={getPage(page)}
            />
            <Footer userCount={users.length} postCount={posts.length}/>
        </div>
    );
}

export default App;
