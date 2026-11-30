import { Link } from "react-router";
import "./Header.css";
import heroImg from "../../../assets/hero.png";
import {useLogin} from "../contexts/LoginContext.jsx";

function Header() {
    const { logout, login, authenticate } = useLogin();
    return (
        <div className="header">
            <div className="headerLeft">
                <img src={heroImg} alt="Image of Red Panda fursona"/>
                <h1>A Cool Blog</h1>
            </div>
            <div className="headerRight">
                {authenticate() ? (<h2>Logged in as <strong>{login.username}</strong></h2>):<p></p>}
            </div>
            <nav className="nav">
                <Link to="/">Home</Link>
                <Link to="/posts">Posts</Link>
                {authenticate() ? (<button className="logout" onClick={logout}>Logout</button>):(<Link to="/login">Login</Link>)}
            </nav>
        </div>
    )
}

export default Header;