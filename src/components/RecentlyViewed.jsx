import {useState, useEffect} from 'react'
import { Link } from "react-router-dom"
import "./RecentlyViewed.css"
import { searchArtist } from "../api/deezer"

function RecentlyViewed() {
    const [recentArtists, setRecentArtist] = useState(() => {
         return JSON.parse(
        localStorage.getItem("recentlyViewed") || "[]"
        )
    })

    const [artistImages, setArtistsImages] = useState({})


    useEffect(() => {
        let cancelled = false

        async function loadArtistImages() {
            const images = {}

            for (const artist of recentArtists) {
                if (artist.image) continue

                try {
                    const deezerArtist = await searchArtist(artist.name)

                    if (deezerArtist?.picture_xl) {
                        images[artist.id] = deezerArtist.picture_xl
                    }
                } catch (error) {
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
    }, [recentArtists])


    if (recentArtists.length === 0) {
        return null
    }
    return (
        <section className="recently-viewed">
            <h2>recently viewed artists</h2>

            <div className="recently-viewed-grid">
                {recentArtists.map((artist) => {
                    const image = artist.image ||
                    artistImages[artist.id]

                    return (
                        <div 
                            key={artist.id}
                            className="recent-artist-card"
                        >
                            {image ? (
                                <img 
                                    src={image}
                                    alt={artist.name}
                                
                                />
                            ) : (
                                <div className="artist-image-placeholder">
                                    No image Available
                                </div>
                            )}
                            <h3>{artist.name}</h3>
                            <p>{artist.genre}</p>

                            <Link to={`/artists/${artist.slug}`}>
                                view Details
                            </Link>
                        </div>
                    )
                })}

            </div>

        </section>
    )
}


export default RecentlyViewed