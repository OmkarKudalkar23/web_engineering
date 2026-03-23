import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {
    const naviagate = useNavigate();
    return (
        <>
            <h1>About</h1>
            <button onClick={() => naviagate('/Contact')}>Contact</button>
        </>

    )
}

export default About