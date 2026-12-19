import { useState, useEffect } from "react";
import './signin.css'
import { Link, useNavigate } from 'react-router-dom'
import Goa from './assets/GOA.png'
export default function Signin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [openMenu, setOpenmenu] = useState(false)

    const navigate = useNavigate()
    useEffect(()=>{
        document.title = "SignIn | GOA";
    },[])
    function handleSubmit(e) {
        
        const users = JSON.parse(localStorage.getItem('users')) || []
        
        const user = {
            email,
            password,
        }

        if (users.find(userr => userr.email === user.email && userr.password === user.password)) {
            alert("you signed in successfully")
            navigate('/home')
        }else{
            alert("Incorrect email or password")
        }
    }

    return(
    <div className="maindiv">
        <header>
                <img className="inhimg" src={Goa} alt="" />            <nav>
                <button 
                    className="burger"
                    onClick={() => setOpenmenu(!openMenu)}
                >
                    ☰
                </button>

            <div className={openMenu ? "opened" : "closed"}>
                <Link to="/register">Register</Link>
                <a href="tel:+995555123456">
                    <button className="btn">Contact us</button>
                </a>
            </div>
            </nav>
        </header>
        
        <div className="fdiv">
        <h1>Sign in</h1>
        <form onSubmit={handleSubmit}>

        <label className="li" htmlFor="email">email:</label>
        <input 
        className="li" 
        type="email" 
        placeholder="email@emali.com..." 
        id="email" 
        name="email" 
        required
        value={email}
        onChange={(e)=>{setEmail(e.target.value)}}
        />

        <label className="li" htmlFor="password">password:</label>
        <input 
        className="li" 
        type="password" 
        placeholder="123456789..." 
        id="password" 
        name="password" 
        required
        value={password}
        onChange={(e)=>{setPassword(e.target.value)}}
        />

        <button id="sub" type="submit">Sign In</button>

        </form>

        </div>

        <footer><p>made by Ilia Gakharia</p><p>© 2026 GOA. All rights reserved.</p><p>Privacy Policy</p><p>Terms & Conditions</p></footer>

    </div>
)
}

