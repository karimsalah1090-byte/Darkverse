import { Link } from "react-router-dom"
import songs from "../data/songs"
import { getSongDetails} from "../utils/lyricsHelpers"

function Lyrics() {

    const allSongs = songs
    .map(song => getSongDetails(song.id))
    .filter(Boolean)


    return (
        <section className="lyrics-page">

            <div className="lyrics-header">
                <h1>Metal Lyrics</h1>
                <p>Explore lyrics from your favorite metal bands.</p>
            </div>

            <div className="lyrics-list">

                {allSongs.map(song => (
                    <div className="lyrics-card" key={song.id}>

                        <div className="lyrics-card-image">
                            <img 
                                src={song.album?.cover?.default || song.album?.cover}
                                alt={song.album?.title}
                                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                            />
                            
                        </div>
                        

                        <div className="lyrics-card-info">

                            <h3>{song.title}</h3>
                            <p>{song.artist?.name}</p>

                            <span>
                                {song.album?.title}
                           </span>

                        </div>

                        <Link to={`/lyrics/${song.id}`}>
                            Read Lyrics
                        </Link>

                    </div>
                ))}

            </div>

        </section>
    )
}
export default Lyrics