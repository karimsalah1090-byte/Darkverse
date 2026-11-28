import {useEffect, useState, useRef} from "react"
import {useParams} from "react-router-dom"
import {getAlbumDetails, getAlbumTracks} from "../api/deezer"
import "./AlbumDetails.css" 


function AlbumDetails() {
    const {albumId} = useParams()

    const [album, setAlbum] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [tracks, setTracks] = useState([])
    const currentAudio = useRef(null)
    



useEffect(() => {
    
    async function fetchAlbum() {
        try {
            setLoading(true)
            setError("")

            const data = await getAlbumDetails(albumId)

            const tracksData = await getAlbumTracks(albumId)
            console.log("TRACKS API RESPONSE:", tracksData)
            setTracks(tracksData.data || [])


            if (data.error) {
                throw new Error(data.error.message)
            }
            setAlbum(data)
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }
    fetchAlbum()
},[albumId])

useEffect(() => {
    if (tracks.length > 0) {
        console.log(tracks.map(track => track.preview))
    }
}, [tracks])

if(loading) return <p>Loading album...</p>
if (error) return <p>{error}</p>
if (!album) return <p>Album not found</p>


return (
    <div className="album-details">
        <img className="album-cover"
            src={album.cover_big}
            alt={album.title}
        />
        <div className="album-info">

        <p>{album.artist.name}</p>
        <p>Release Date: {album.release_date}</p>
        <p>Year: {album.release_date?.slice(0,4)}</p>
        <p>
            Genre: {album.genres?.data?.map(genre => genre.name).join(", ") || "Not Available"}
        </p>
        <p>Tracks: {album.nb_tracks}</p>

        </div>

        <h1 className="album-title">
            {album.title}
        </h1>
        <h2>Track Listing</h2>

        <div className="track-list">
            {tracks.map((track => (
                
                <div key={track.id} className="track-item">
                    <span>{track.track_position}.</span>
                    <span>{track.title}</span>
                    {track.preview && (
                        <audio controls preload="metadata" src={track.preview} 
                            onPlay={(e) => {
                                if (
                                    currentAudio.current &&
                                    currentAudio.current !== e.currentTarget
                                ) {
                                    currentAudio.current.pause()
                                }
                                currentAudio.current = e.currentTarget
                            }}
                        />
                    )}
            
                    <a href={track.link} target="_blank" rel="noreferrer">
                        Listen on Deezer
                    </a>
                    <span>{Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, "0")}</span>

                </div>
            )))}
        </div>
    </div>
)}
export default AlbumDetails