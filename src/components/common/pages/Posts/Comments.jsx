import React from 'react';
import { useState } from 'react';
import {useLogin} from "../../contexts/LoginContext.jsx";
import "./Comments.css";

function Comments() {

    const { login, authenticate } = useLogin();
    const [comments, setComments] = useState({
        name: login.username,
        content: '',
    });

    const [commentList, setCommentList] = useState([]);

    const addComment = (comment) => {
        setCommentList([...commentList, comment])
    }

    return (
        <div>
            <div className="commentSection">
            <section>
                <h3 className="commentsTitleThing"><b>Comments</b></h3>

            {authenticate() ?
                // If they are authenticated
                <div className="commentSubmission">
                    <div>
                    <textarea
                        id="comment"
                        value={comments.content}
                        onChange={(e) => setComments({...comments, content: e.target.value})}
                        name="comment"
                        rows="8"
                        minLength="10"
                        placeholder="Add a comment here!" required></textarea>
                    </div>
                    <button type="submit" className="commentButton" onClick={(e) => addComment(comments)}>Submit</button>
                </div>

                :
                // If they are not
                <h2 className="commentsPleaseLogin">Please login to make comments...</h2>

            }
                {commentList.length === 0 ? <p className="noCommentsWarning">There are no comments to display</p> : <div className="existingComments">
                    <h4>Existing Comments:</h4>
                    <ul>
                        {commentList.map((value) => (
                            <div key={value.index} className="individualCommentThingy">
                                <p className="author"><b>Author: </b>{value.name}</p>
                                <p>{value.content}</p>
                            </div>
                        ))}
                    </ul>
                </div>}

            </section>
            </div>

        </div>
    )
}

export default Comments
