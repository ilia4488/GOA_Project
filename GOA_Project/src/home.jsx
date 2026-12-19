import { useEffect, useState } from "react";
import './home.css'
import founder from './assets/founder.png'
import Goa from './assets/GOA.png'
import { Link } from 'react-router-dom'
export default function Home() {
    const [search, setSearch] = useState('')
    const [openMenu, setOpenmenu] = useState(false)
    const courses = [
        {
            name: "Programming & Web Development",
            image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQASOkUgRuhqJdWuGfK1B0QL3zchiWyh_0cNIXCQkm0ZiAb8gn4HRE0mWfBqF0"
        },
        {
            name: "Artificial Intelligence (AI) & Algorithms",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDLq_WrTTAPrtClWZnWiKGOgrT7Jk0tkYFsW1TDwI2ZoiMzZYvO9Q6AgRj&s=10"
        },
        {
            name: "SQL & Databases",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDLWYJHWZUBKT7SG7cJ1i8LthKlsvehiLLPVLy73YmotN7ukJNV904190a&s=10"
        },
        {
            name: "Cybersecurity",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyb3f3NySSlErp_Z4z3N45-poBapejMfT_l_TOWByJCwS-Mt4BbcuN-dA&s=10"
        },
        {
            name: "Game Development",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3xM-bmusHdjQ71EK_5TNXTag-eihfwmvZACvfq6wfZuReAwRy--CClDa6&s=10"
        },
        {
            name: "Graphic Design",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRsOIn9PYCHqIPOB300khIkJi9FqnelHiJkGoC4Vo8GXDkbbRGE3_1P28&s=10"
        }
    ]
    const searchedProducts = courses.filter(course => course.name.toLowerCase().includes(search.toLowerCase()))
    useEffect(()=>{
        document.title = "Home | GOA";
    },[])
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
                <Link to="/home">Home</Link>
                <Link to="/register">Register</Link>
                <Link to="/about">About</Link>
                <a href="tel:+995555123456">
                    <button className="btn">Contact us</button>
                </a>
            </div>
            </nav>
        </header>
        


<main>
    <h1 className="fh1">Goal Oriented Academy</h1>
    <h3>Shortly about GOA</h3>
    <p>
        Goal-Oriented Academy (GOA) is an educational academy in Georgia founded by Nika Keshelava. It focuses on programming, technology, personal development, and leadership.
    </p>

    <p>
        GOA aims to help students develop practical skills, build confidence, think independently, and work towards their personal and professional goals.
    </p>

    <p>
        GOA focuses on helping young people discover their potential, develop valuable skills, and become confident, disciplined, and independent individuals.
    </p>

    <h1 className="sh1">GOAs Courses</h1>
    <input
    name="searchbar"
    type="text"
    placeholder="search course"
    value={search}
    onChange={(e)=>{setSearch(e.target.value)}}
    />
    <div className="container">
        {searchedProducts.map((course)=>{
            return(
                <div className="card" key={course.id}>
                    <p className="cardp">{course.name}</p>
                    <img className="simg" src={course.image} alt={course.name} />
                    <Link to="/register"><button className="btn">Start learning</button></Link>                    
                </div>
            )
        })}
    </div>

    <div className="founder">
        <h1>GOAs Founder Nika Keshelava</h1>
        <img className="fndrimg" src={founder} alt="" />
    </div>
</main>

        <footer><p>made by Ilia Gakharia</p><p>© 2026 GOA. All rights reserved.</p><p>Privacy Policy</p><p>Terms & Conditions</p></footer>

    </div>
)
}