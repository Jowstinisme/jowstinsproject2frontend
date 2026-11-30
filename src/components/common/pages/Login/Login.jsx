import React, {useState} from 'react';
import {useLogin} from '../../contexts/LoginContext.jsx';
import {useNavigate} from "react-router";
import "./Login.css";

function Login() {
    const [formInput, setFormInput] = useState({
        username: "",
        password: "",
    });

    const { loginHere } = useLogin();
    let navigate = useNavigate();

    const submitForm = async (e) => {
        e.preventDefault();

        const login = loginHere(formInput.username, formInput.password);
        if (login) {
            navigate("/")
        } else {
            alert("Incorrect username/password.");
        }
    };

    return (
        <div className="hateIHateIHate">
            <form onSubmit={submitForm} className="loginForm">
                <h2 className="loginHeading">Login Here</h2>
                <input
                    className="loginUsername"
                    placeholder="Username"
                    required
                    value={formInput.username}
                    onChange={e => setFormInput({ ...formInput, username: e.target.value })}
                />
                <input
                    type="password"
                    className="loginPassword"
                    placeholder="Password"
                    required
                    value={formInput.password}
                    onChange={e => setFormInput({ ...formInput, password: e.target.value })}
                />
                <button type="submit">Submit</button>
            </form>
            <h4>Example Usable usernames & passwords</h4>
            <p>Username: justin | password: password</p>
            <p>Username: johnny | password: Ronald</p>
            <p>Username: admin | password: root</p>
        </div>
    );

}

export default Login
