import "./Hero.css"
import heroimg from "../assets/hero.png"
import { Link } from "react-router-dom"

function Hero() {
    return (
        <section className="hero"
        style={{
            backgroundImage: `url(${heroimg})`
        }}
       >

            <div className="hero-content">

                <p className="hero-subtitle">
                    WELCOME TO THE DARK SIDE
                </p>

                <h1>
                    WHERE METAL <span>NEVER DIES</span>
                </h1>

                <p className="hero-description">
                    Explore the world of metal music.
                    Discover legendary bands, iconic albums,
                    the latest news and album reviews.
                </p>

                <Link to="/artists" className="hero-button">
                    EXPLORE ARTISTS
                </Link>

                {/* <button className="hero-button">
                    EXPLORE ARTISTS
                </button> */}

            </div>

        </section>
    )
}
export default Hero