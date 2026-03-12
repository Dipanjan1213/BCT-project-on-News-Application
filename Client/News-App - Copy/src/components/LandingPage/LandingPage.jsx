import "./LandingPage.css";
import {useNavigate}from "react-router-dom"
import Login from "../Login/Login.jsx";
import SignUp from "../Signup/Signup.jsx";
const LandingPage=()=>{
    const Navigate =useNavigate();
    return (

        <div className="landing-container">
            <h1 className="lh1">Welcome to My News App</h1>
            <div classNamee="lbtn">
                <div className="style">
                <button onClick={()=>Navigate('/signup')}>SignUp</button>
                <button onClick ={()=>Navigate('/login')}>Login</button>
                </div>
            </div>
        </div>
    )
}

export default LandingPage;