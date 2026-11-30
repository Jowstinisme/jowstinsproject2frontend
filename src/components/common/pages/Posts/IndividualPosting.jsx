import React, {useState} from 'react'
import {useParams} from "react-router";
import Comments from "./Comments.jsx";
import "./IndividualPosting.css"

function IndividualPosting(post) {
    const postID = useParams().postID;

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

    const posting = posts.find(post => post.id === Number(postID));

    return (

        <div className="bufferz">
            <div className="post">
                <h2>{posting.title}</h2>
                <p>{posting.content}</p>
            </div>
            <Comments/>
        </div>
    )
}

export default IndividualPosting
