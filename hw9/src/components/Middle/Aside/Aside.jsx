import React, {useMemo} from 'react';
import Section from "./Section/Section";

const Aside = ({posts, openPost}) => {

    const sortedPosts = useMemo(() => {
        if (!posts)
            return []
        return [...posts].sort((a, b) => b.id - a.id).slice(0, 5)
    }, [posts])

    return (
        <aside className="sidePosts">
            {sortedPosts.map((post) =>
                <Section post={post} key={post.id} openPost={openPost}/>
            )}
        </aside>
    );
};

export default Aside;