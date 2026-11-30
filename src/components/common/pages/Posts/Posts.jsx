import React, {Component} from 'react';
import "./Posts.css"
import {Link} from "react-router";

function Posts() {
    const posts = [{
        id: 0,
        title: 'Working in the mines',
        content: 'I really do hate working the mines, of this coal town. Those city folk think that they can work us to the bone. Well... once they hear my banjo strummin, they will be so flabber gaster that they will give me a 2 cent raise. I do say.',
    },
        {
            id: 1,
            title: 'Fighting Deathclaws',
            content: 'Yesterday while searching for caps, I was looking around in the old mines down south. You know... the ones next to Crazy Daves place. That guy was always a weirdo, but anyways. There was this hughmoughous being. Absolutely ginormous. Completely horrendous.'
        },
        {
            id: 2,
            title: 'Cheeseburger',
            content: 'How do I make a cheese burger?'
        }];

        return (
            <div>
                <div className={"buffer"}></div>
                <h2 className={"newPostingTitle"}>Recent Posts</h2>
                <div className={"allPosts"}>
                    <div className = "eachPost">
                        {posts.map((post) => (
                            <article key={post.id} className={"individualPost"}>
                                <Link to={`/posts/${post.id}`}>
                                    <h2>{post.title}</h2>
                                    <p>{post.content.length >= 100 ? post.content.slice(0, 100) + "..." : post.content}</p>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        );
}

export default Posts;