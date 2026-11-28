import { useParams } from "react-router-dom"
import genres from "../data/genres"
import artists from "../data/artists"
import {Link} from "react-router-dom"
import { useEffect, useState} from "react"
import { searchArtist } from "../api/deezer"

function GenreDetails() {
    const {genreId} = useParams()
    
    const [artistImages, setArtistsImages] = useState({})
   

    const selectedGenre = genres.find((genre) => 
        genre.id === Number(genreId)
    )
    const genreArtists = selectedGenre
    ? artists.filter(
        (artist) => artist.genre === selectedGenre.name    
    )
    : []

    useEffect(() => {
        let cancelled = false

        async function loadArtistImages() {
            const images = {}

            for (const artist of genreArtists) {
                if (artist.image) continue

                try {
                    const deezerArtist = await searchArtist(artist.name)

                    if (deezerArtist?.picture_xl) {
                        images[artist.slug] = deezerArtist.picture_xl
                    }
                } catch(error) {
                    console.error(error)
                }
            }
            if (!cancelled) {
                setArtistsImages(images)
            }
        } 

        loadArtistImages()

        return () => {
            cancelled = true
        }
    },[genreId])

    if (!selectedGenre) {
        return <h2>Genre Not Found</h2>
    }
    if (genreArtists.length === 0) {
        return <h2>No artists Found in this Genre</h2>
    }

    return (
        <section className="genre-details">
            
            <h1>{selectedGenre.name}</h1>
            <p>{selectedGenre.description}</p>

            <div className="genres-artists">
                {genreArtists.map((artist) => (
                    <div key={artist.slug}>
                      {(artist.image || artistImages[artist.slug]) && (
                        <img 
                            src={artist.image || artistImages[artist.slug]}
                            alt={artist.name}
                            onError={(e) => e.currentTarget.remove()}
                        />
                      )}
                        <h3>{artist.name}</h3>
                        <Link to={`/artists/${artist.slug}`}>
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default GenreDetails