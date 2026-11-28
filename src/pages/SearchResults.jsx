import { useSearchParams,useNavigate, Link} from 'react-router-dom'
import artists from "../data/artists"
import genres from '../data/genres'
import "./SearchResults.css"

function SearchResults() {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    
    const query = searchParams.get("q") || ""
    const searchTerm = query.toLowerCase().trim()

    const filteredArtists = artists.filter((artist) => 
        artist.name.toLowerCase().includes(searchTerm) ||
        artist.genre.toLowerCase().includes(searchTerm)
    )
    const filteredGenres = genres.filter((genre) => 
        genre.name.toLowerCase().includes(searchTerm)
    )
    const filteredAlbums = artists.flatMap((artist) =>
        (artist.albums ?? []) 
        .filter((album) => 
        album.title.toLowerCase().includes(searchTerm) ||
        artist.name.toLowerCase().includes(searchTerm) ||
        artist.genre.toLowerCase().includes(searchTerm)
        )
        .map((album) => ({
            ...album,
            artistName: artist.name,
            artistSlug: artist.slug
        }))
    )
    const totalResults = 
        filteredArtists.length +
        filteredGenres.length +
        filteredAlbums.length 

    return (
        <section className = "search-results">
            <h1>Search Results</h1>
            <p>Showing results for: "{query}"</p>

            <button onClick = {() => navigate("/")}>
                Clear Search
            </button>

            <p className="results-count">
                found {totalResults} results
            </p>

            {filteredArtists.length > 0 && (
                <div className="search-section">
                    <h2>Artists</h2>

                    {filteredArtists.map((artist) => (
                        <div key={artist.id}>
                            <Link to= {`/artists/${artist.slug}`}>
                                {artist.name}
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            {filteredGenres.length > 0 && (
                <div className="search-section">
                    <h2>Genres</h2>

                    {filteredGenres.map((genre) => (
                        <div key={genre.id}>
                            <Link to={`/genres/${genre.id}`}>
                            {genre.name}
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            {filteredAlbums.length > 0 && (
                <div className="search-section">
                    <h2>Albums</h2>

                <div className="search-albums-grid">
                    {filteredAlbums.map((album) => 
                        <div className="search-album-card" key={`${album.artistSlug}-${album.id}`}>
                            
                            <img src={album.cover} alt={album.title} />

                            <div className="album-info">
                                <h3>{album.title}</h3>

                                <p>
                                    Artist: {" "}
                                    <Link to={`/artists/${album.artistSlug}`}>
                                        {album.artistName}
                                    </Link>
                                </p>

                                <span>{album.year}</span>

                            </div>

                        </div>
                    )}

                </div>
                </div>
            )}
            {filteredArtists.length === 0 &&
             filteredGenres.length === 0 &&
             filteredAlbums.length === 0 && (
                <div className="no-results">
                    <h2>No Results Found</h2>
                    <p>Sorry, we couldn't find anything matching "{query}"</p>

                </div>
             )}
        </section>
    )
}
export default SearchResults