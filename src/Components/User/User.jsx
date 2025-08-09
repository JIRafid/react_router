import React from 'react';
import { Link } from 'react-router-dom';

const User = ({user}) => {
    const {id, name, username, email, phone, website} = user;
    return (
        <div>
            <h2>{name}</h2>
            <p>Username: {username}</p>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <p>Website: {website}</p>
            <Link to = {`/user/${id}`}> <button>Show Details</button> </Link>
        </div>
    );
};

export default User;