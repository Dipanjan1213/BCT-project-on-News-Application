import {BrowserRouter,Routes,Route} from 'react-router-dom';
import LandingPage from '../components/LandingPage/LandingPage.jsx';
import Login from '../components/Login/Login.jsx'
import Signup from '../components/Signup/Signup.jsx'
import Home from '../components/Home/Home.jsx'

const Router=()=>{
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/signup" element={<Signup/>}/>
                <Route path="/home" element={<Home/>}/>
            </Routes>
        </BrowserRouter>
    )
}
export default Router;