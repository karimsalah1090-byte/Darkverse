import artists from "../data/artists"
import "./FeaturedArtists.css";
import {useState, useEffect} from "react"
import { searchArtist } from "../api/deezer";
import { Link } from "react-router-dom"



function FeaturedArtists() {
    const [artistImages, setArtistImages] = useState({})
    const featuredArtists = artists.slice(0,8)

    useEffect(() => {
        let cancelled = false

        async function loadArtistImages() {
            const images = {}

            for (const artist of featuredArtists) {
                if (artist.image) continue

                try {
                    const deezerArtist = await searchArtist(artist.name)
                    if (deezerArtist?.picture_xl) {
                        images[artist.id] = deezerArtist.picture_xl
                    }
                } catch (error) {
                    console.error(
                        `failed to load image for ${artist.name}:`, error
                    )
                }
            }
            

            if (!cancelled) {
                setArtistImages(images)
            }
        }
            loadArtistImages()

            return () => {

            cancelled = true
        }
        }, [])
    
       
        return (
            <section className="featured-artists">
                <div className="section-header">
                    <h2>Featured <span>Artists</span></h2>
                    <p>Discover some of the greatest names oa metal music...</p>
                </div>
                <div className="artists-grid">
                    {featuredArtists.map((artist) => (
                        <div className="artist-card" key={artist.id}>
                            <img 
                                src={artist.image || artistImages[artist.id]}
                                alt={artist.name}
                            />
                            <h3>{artist.name}</h3>
                            <p>{artist.genre}</p>
                            <Link to={`/artists/${artist.slug}`} className="view-artist">
                                View Artist
                            </Link>
                        </div>
                    ))}

                </div>
                <div className="view-all-artists">
                    <Link to="/artists">
                        View All Artists
                    </Link>
                </div>

            </section>
            
        )}



export default FeaturedArtists


