import { useState, useEffect } from "react";
import './register.css'
import { Link, useNavigate } from 'react-router-dom'
import Goa from './assets/GOA.png'
export default function Register() {
    const [firstname, setFirstname] = useState('')
    const [lastname, setLastname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [gender, setGender] = useState('')
    const [age, setAge] = useState('')
    const [openMenu, setOpenmenu] = useState(false)

    const navigate = useNavigate()

    useEffect(()=>{
        document.title = "Register | GOA";
    },[])

    function handleSubmit(e) {
        
        const users = JSON.parse(localStorage.getItem('users')) || []
        
        const user = {
            firstname,
            lastname,
            email,
            password,
            gender,
            age
        }

        
        if (user.password.length < 8) {
            e.preventDefault()
            return alert('password must be longer or equal of 8')
        }
        if(user.age < 18){
            e.preventDefault()
            return alert('you must be 18 or older')
        }
        if (users.find(userr => userr.email === user.email)) {
            e.preventDefault()
            return alert('This email is already registered')
        }

        users.push(user)
        localStorage.setItem('users',JSON.stringify(users))
        alert("you registered successfully")
        navigate('/signin')
    }

    return(
    <div className="maindiv">
        <header>
            <img className="inhimg" src={Goa} alt="" />
            <nav>
                <button 
                    className="burger"
                    onClick={() => setOpenmenu(!openMenu)}
                >
                    ☰
                </button>

            <div className={openMenu ? "opened" : "closed"}>
                <Link to="/signin">Sign In</Link>
                <a href="tel:+995555123456">
                    <button className="btn">Contact us</button>
                </a>
            </div>
            </nav>
        </header>
        
        <div className="fdiv">
        <h1>Registration Form</h1>
        <form onSubmit={handleSubmit}>
        
        <label className="li" htmlFor="fname">first name:</label>
        <input 
        className="li" 
        type="text" 
        placeholder="example firstname..." 
        id="fname" 
        name="fname" 
        required
        value={firstname}
        onChange={(e)=>{setFirstname(e.target.value)}}
        />
        
        <label className="li" htmlFor="lname">last name:</label>
        <input 
        className="li" 
        type="text" 
        placeholder="example lastname..." 
        id="lname" 
        name="lname" 
        required
        value={lastname}
        onChange={(e)=>{setLastname(e.target.value)}}
        />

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

        
        <label className="li" htmlFor="gender">Gender:</label>

        <select 
        id="gender" 
        name="gender" 
        defaultValue="" 
        required
        value={gender}
        onChange={(e)=>{setGender(e.target.value)}}
        >
        <option value="" disabled hidden>Select gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="prefer-not-to-say">Prefer not to say</option>
        </select>


        <label className="li" htmlFor="age">age:</label>
        <input 
        min={0}
        onKeyDown={(e) => {
            if (e.key === "-") {
                e.preventDefault()
            }
        }}
        className="li" 
        type="number" 
        placeholder="exmple 20" 
        id="age" 
        name="age" 
        required
        value={age}
        onChange={(e)=>{setAge(e.target.value)}}
        />

        <button id="sub" type="submit">Register</button>

        </form>

        </div>

        <footer><p>made by Ilia Gakharia</p><p>© 2026 GOA. All rights reserved.</p><p>Privacy Policy</p><p>Terms & Conditions</p></footer>

    </div>
)
}

