import { useParams, Link} from "react-router-dom"
import { getSongDetails} from "../utils/lyricsHelpers"
import { useState, useEffect} from "react"
import { getSongLyrics} from "../api/lrclib"
import "./LyricsDetails.css"

function LyricsDetails() {
    const { songId } = useParams()
    const song = getSongDetails(songId)
    const [lyricsData, setLyricsData] = useState(null)
    const [loadingLyrics, setLoadingLyrics] = useState(false)
    const [lyricsError, setLyricsError] = useState("")
    
    useEffect(() => {
        if (!song) return
        setLyricsData(null)

        async function fetchLyrics() {
            try {
                setLoadingLyrics(true)
                setLyricsError("")

                const result = await getSongLyrics({
                    artistName: song.artist?.name,
                    title: song.title,
                    albumTitle: song.album?.title,
                    duration: song.duration
                })
                setLyricsData(result)
            } catch (error) {
                setLyricsError(error.message)
            } finally {
                setLoadingLyrics(false)
            }
        }
        fetchLyrics()
    },[song?.id])

    if (!song) {
        return <h2>Song Not Found</h2>
    }

    return (
        <section className="lyrics-details">
            <div className="lyrics-main">
            <div className="lyrics-album-cover">
                <img
                    src={song.album?.cover}
                    alt={song.album?.title}
                >
                
                </img>

            </div>
            <div className="lyrics-info">
                <h1>{song.title}</h1>

                <p>
                    Artist:
                    <Link to={`/artists/${song.artist?.slug}`}>
                        {song.artist?.name}
                    </Link>
                </p>

                <p>
                    Album:
                    <Link to={`/albums/${song.album?.id}`}>
                        {song.album?.title}
                    </Link>
                </p>

                <p>Year: {song.year}</p>
                <p>Duration: {song.duration}</p>
            </div>

            <div className="lyrics-content">
                <h2>Lyrics</h2>

                {loadingLyrics ? (
                    <p>Loading lyrics...</p>
                ) : lyricsError ? (
                    <p>{lyricsError}</p>
                    
                ) : lyricsData?.plainLyrics ? (
                    <p> {lyricsData.plainLyrics.replace(/^\[\d{2}:\d{2}(?:\.\d+)?\]\s?/gm, "")}</p>
                ) : (
                    <p>Lyrics are not available yet</p>
                )}
            </div>
            </div>

        </section>
    )
}
export default LyricsDetails