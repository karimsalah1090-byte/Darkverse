import {useParams} from 'react-router-dom'
import {useState, useEffect} from "react"
import {searchArtist, getArtistAlbums, getAlbumDetails, getAlbumTracks} from "../api/deezer"
import artists from '../data/artists'
import "./ArtistsDetails.css"
import albums from "../data/albums"



function ArtistDetails() {
    const{ slug } = useParams()
    const artist = artists.find((artist) => artist.slug === slug)
    const displayArtist = artist
    const [deezerArtistImage, setDeezerArtistImage] = useState(null)

    useEffect(() => {
        if(!artist) return
        

        const viewedArtists = JSON.parse(
            localStorage.getItem("recentlyViewed") || "[]"
        )
        const updatedArtists = [
            artist,
            ...viewedArtists.filter((item) => item.id !== artist.id)
        ].slice(0,5)

        localStorage.setItem(
            "recentlyViewed",
            JSON.stringify(updatedArtists)
        )
        
    },[artist])

    useEffect(() => {
        if(!artist) return

        let cancelled = false

        async function fetchDeezerAlbums() {
            try {
                setDeezerLoading(true)
                setDeezerError("")
                setDeezerAlbums([])
                const deezerArtist = await searchArtist(artist.name)
                if (!cancelled) {
                    setDeezerArtistImage(deezerArtist?.picture_xl || null)
                    
                }
                if (!deezerArtist) {
                    throw new Error ("Artist not found on Deezer")
                }
                const result = await getArtistAlbums(deezerArtist.id)

                const albumsWithTracks = await Promise.all(
                    result.albums.map(async(album) => {
                        const tracks = await getAlbumTracks(album.id)

                        return {
                            ...album,
                            trackCount: tracks.total
                        }
                    })
                 
                )
        
                if (!cancelled) {
                    setDeezerAlbums(albumsWithTracks)
                }
            } catch (error) {
                if (!cancelled) {
                    setDeezerError(error.message)
                }
            } finally {
                if (!cancelled) {
                    setDeezerLoading(false)
                }
            }
        }
        fetchDeezerAlbums()

        return () => {
            cancelled = true
        }
    }, [artist])

    const [deezerAlbums, setDeezerAlbums] = useState([])
    const [deezerLoading, setDeezerLoading] = useState(false)
    const [deezerError, setDeezerError] = useState("")

    const artistAlbums = albums.filter(
        (album) => album.artistId === artist?.id
    )

    const localAlbums = artistAlbums.map((album) => ({
        id: `local-${album.id}`,
        title: album.title,
        cover: album.cover,
        year: album.year,
        source: "local"
    }))
    const externalAlbums = deezerAlbums.map((album) => ({
        id: `deezer-${album.id}`,
        title: album.title,
        cover: album.cover_medium || album.cover,
        year: album.release_date?.slice(0, 4) || "Unknown",
        releaseDate: album.release_date || "Unknown",
        trackCount: album.trackCount ?? 0,
        link: album.link,
        source: "deezer"
    }))
        const compinedAlbums = externalAlbums.length > 0
            ? externalAlbums
            : localAlbums
    
    .filter((album, index, self) =>
        index === self.findIndex(
            (item) => 
                item.title.toLowerCase().trim() ===
                album.title.toLowerCase().trim()
    ))
    const discography = compinedAlbums.map((album) => (
        <div className="artist-album-card" key={album.id}>
            <img src={album.cover} alt={album.title}/>
            <h3>
                <a href={album.link} target="_blank" rel="noopener noreferre">
                {album.title}</a>
            </h3>
            <p>{album.year}</p>
            <p>Release Date: {album.releaseDate}</p>
            <p>Tracks: {album.trackCount}</p>

        </div>
    ))

    // const discography = artistAlbums.map((album) => (
    //     <div key={album.id}>
    //         <img src={album.cover} alt={album.title} />
    //         <h3>{album.title}</h3>
    //         <p>{album.year}</p>
    //     </div>
    // ))    

    if (!displayArtist) {
        return <h2>Artist not Found</h2>
    }

    return (
    <>
        <div className="artist-details">
            {(displayArtist.image || deezerArtistImage) ? (
                <img 
                    className="artist-details-image"
                    src={displayArtist.image || deezerArtistImage}
                    alt={displayArtist.name}
                />
            ) : (
                <div className="artist-image-placeholder">
                    No image Available
                </div>
            )}
          

            <div className="artist-info">
                <h1>{displayArtist.name}</h1>
                <p>{displayArtist.genre}</p>
                <p>{displayArtist.country}</p>
                <p>Origin: {displayArtist.origin || displayArtist.country}</p>

                <p className="artist-bio">
                    {displayArtist.bio}
                </p>
            </div>
        </div>
       
        { artist.members?.length > 0 && (
           <section className="band-members">
            <h2>Current Members</h2>
            <div className="members-grid">
                {artist.members?.map((member, index) => (
                    <div className="member-card" key={index}>
                        <h3>{member.name}</h3>
                        <p>{member.role}</p>
                        <p>{member.period}</p>

                    </div>
                ))}

            </div>

        </section>
        )}
           

        <section className="discography">
            <h2>Discography</h2>

            <div className="artist-albums-grid">
                {discography}
            </div>
        </section>

         {artist.history?.length > 0 && (
            <section className="band-history">
                <h2>Band History</h2>
                <div className="history-timeline">
                    {Array.isArray(artist.history) && artist.history.map((event, index) => (
                        <div className="history-item" key={index}>
                            <h3>{event.year} - {event.title}</h3>
                            <p>{event.description}</p>
                        </div>
                    ))}
            
                </div>
            </section>
        )}
  
    </>
    )
}

export default ArtistDetails