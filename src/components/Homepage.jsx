import './Homepage.css';
import picOfMe from '../assets/PXL_20251017_162953502.PORTRAIT.jpg';
import {useLogin} from "../components/common/contexts/LoginContext.jsx";
import doorGuard from "../assets/adam-neumann-U-VrW2gDA9g-unsplash.jpg"

function Homepage() {
    const { login, authenticate } = useLogin();

    return (
        <div className = "homepage">
            <div className={"introductionContainer"}>
                {authenticate() ? (<img src={picOfMe} alt="A nice picture of Justin, the site creator." />):(<img src={doorGuard} alt="A nice picture of Justin, the site creator." />)}
                <div className={"introductionContent"}>
                    <h2>/ᐠ˵- ⩊ -˵マ</h2>
                    {authenticate() ? (<p>Hello there, {login.username}! Welcome to my blog, you can see my picture on the left. You can also now make comments under posts! I hope you really enjoy my site!</p>):(<p>Well, well well. I don't know who you are bud. You should probably log in, if you want to make a comment, you should Login.</p>)}
                </div>
            </div>
            <div className="widgetView">
            </div>
        </div>
    )
}

export default Homepage