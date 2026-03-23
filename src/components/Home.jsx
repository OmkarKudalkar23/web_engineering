import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
    const navigate = useNavigate();
    const [count, setCount] = useState(0);
    const [light, setLight] = useState(false);

    return (
        <div className={`home-container ${light ? 'dark-mode' : 'light-mode'}`}>
            <div className="card">
                <span className={`status-badge ${light ? 'badge-on' : 'badge-off'}`}>
                    {light ? 'Dark Mode' : 'Light Mode'}
                </span>

                <h1>Welcome Home</h1>

                <div className="counter-display">{count}</div>

                <div className="button-group">
                    <button className="btn-primary" onClick={() => setCount(count + 1)}>Increment</button>
                    <button className="btn-secondary" onClick={() => setCount(count - 1)}>Decrement</button>
                    <button className="btn-outline" onClick={() => setLight(!light)}>Toggle Theme</button>
                </div>

                <div className="button-group">
                    <button className="btn-secondary" onClick={() => navigate('/about')}>Go to About</button>
                </div>
            </div>
        </div>
    )
}

export default Home