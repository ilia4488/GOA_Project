import { useState, useEffect } from "react";
import './about.css'
import { Link } from 'react-router-dom'
import longimg from './assets/longimg.png'
import Goa from './assets/GOA.png'
export default function About() {
    const [openMenu, setOpenmenu] = useState(false)
useEffect(()=>{
        document.title = "About | GOA";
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
<h1 className="fh1">About Goal-Oriented Academy (GOA)</h1>
<p>
    Goal-Oriented Academy (GOA) is a programming 
    and tech education academy dedicated to turning 
    students into disciplined, job-ready developers. 
    Unlike traditional classrooms that focus strictly 
    on passive theory, GOA centers on hands-on learning, 
    practical projects, and building real-world coding 
    skills from day one.
</p>
<h2>What We Focus On</h2>

<ol>
    <li><span>1)    </span>
        Practical Coding: Students learn modern web 
        development and programming fundamentals—including 
        HTML, CSS, JavaScript, React, Node.js, and Python—by
         writing code and building functional projects.
    </li>
    <li><span>2)    </span>
        Discipline & Mindset: Technical skills aren't 
        enough on their own. GOA emphasizes consistency, 
        problem-solving, and taking personal responsibility 
        for your own progress.
    </li>
    <li><span>3)    </span>
        Mentorship & Community: Learning is structured 
        around active guidance from mentors and 
        collaboration with peers who share the same drive 
        to grow. and much more.
    </li>
</ol>
<h2>GOAs gallery</h2>
<div className="container2">
    <div className="upper">
        <img id="id1" className="simg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuyEL05zh64R0GQdr3bRkCrrf3JV8YCd7KJbu_AkCupcihOQhxlYvTzvjF&s=10" alt="" />
        <img id="id2" className="simg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG7jZHPVTJDZLs14cAd20pMiYM1r26EYLLkt-f8--MdkOg1dynPfm1vh7G&s=10" alt="" />
        <img id="id3" className="simg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYsalSuRaQqxprwfQmges0nPQmQxqVArUqxVSc0-dwokE66CCKAHuqlIO0&s=10" alt="" />

    </div>
    <div className="lower">
        <img id="id4" src={longimg} alt="" />
    </div>
</div>
        

<h2>GOAs mission</h2>
<p>
    GOAs goal is straightforward: help students move from beginners 
    to capable, independent developers who know how to think, debug, 
    and build things that actually work.
</p>
</main>

    <Link to="/register">
    <button className="btn">Start learning</button>
    </Link>

        <footer><p>made by Ilia Gakharia</p><p>© 2026 GOA. All rights reserved.</p><p>Privacy Policy</p><p>Terms & Conditions</p></footer>

    </div>
)
}