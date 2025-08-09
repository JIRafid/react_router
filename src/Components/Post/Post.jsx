import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Post = ({post}) => {
    const {id, title} = post;
    const navigate = useNavigate();
    const handleShowDetails = () => {
        navigate(`/posts/${id}`);
    }
    return (
        <div>
            <h4>Post of Id: {id}</h4>
            <p>{title}</p>
            <button onClick={handleShowDetails}>Click to see details</button>
        </div>
    );
};

export default Post;