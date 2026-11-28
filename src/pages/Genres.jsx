import genres from "../data/genres"
import "./Genres.css"
import { Link } from "react-router-dom"

function Genres() {
    return (
        <section>
            <h1 className="genres-page">Explore Metal Genres</h1>
            <div className="genres-grid">
            {genres.map((genre) => {
                return (
                <Link
                    to={`/genres/${genre.id}`}
                    key={genre.id}
                    className="genre-link"
                >
                    <div className="genre-card">
                        <h2>{genre.name}</h2>
                        <p>{genre.description}</p>
                    </div>
                </Link>
            )})}
            </div>
        </section>
    )
}
export default Genres

    