import "./Navbar.css"
import { NavLink, useNavigate} from "react-router-dom"
import { useState } from 'react'

function Navbar() {
    const [search, setSearch] = useState("")
    const navigate = useNavigate()

    function handleSearch() {
        const query = search.trim()

        if(!query) return
        navigate(`/search?q=${encodeURIComponent(query)}`)
        setSearch("")
    }
    return (
        
        <nav className="navbar">

            <div className="navbar-logo">
                <h2>dark<span>Verse</span></h2>
            </div>

            <ul className="navbar-links">
                <li><NavLink 
                    to="/"
                    className={({ isActive }) => 
                    isActive ? "active-link" : ""}>
                        Home
                    </NavLink>
                </li>

                <li><NavLink 
                to="/artists"
                className={({ isActive }) => isActive ? "active-link" : ""}>
                    Artists
                </NavLink></li>

                <li><NavLink 
                to="/genres"
                className={({ isActive }) => isActive ? "active-link" : ""}>
                    Genres
                </NavLink></li>

                {/* <li><NavLink 
                to="/albums"
                className={({ isActive}) => isActive ? "active-link" : ""}>
                    Albums
                </NavLink></li> */}

                <li><NavLink 
                to="/News"
                className={({isActive}) => isActive ? "active-link" : ""}>
                    News
                </NavLink></li>

                <li><NavLink 
                to="/reviews"
                className={({isActive}) => isActive ? "active-link" : ""}>
                    Reviews
                </NavLink></li>
            </ul>

            <div className="navbar-search">
                <input 
                type="text" 
                placeholder="Search metal music..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch()
                }}
                />
                <button
                    type="button"
                    onClick={handleSearch}
                >
                    Search</button>

            </div>
        </nav>
    )
}
export default Navbar