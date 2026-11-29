import artists from "../data/artists"
import "./artists.css"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import "../components/Pagination.css"
// import { getArtistImage } from "../api/musicapi"
import { searchArtist } from "../api/deezer"


function Artists() { 
    const [search,setSearch] = useState("")
    const [selectedGenre, setSelectedGenre] = useState("All")
    const [sortBy, setSortBy] = useState("default")
    const [selectedLetter, setSelectedLetter] = useState("All")
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")
    const [artistImages, setArtistImages] = useState([])
        const testArtist = {
        id: "test-001",
        musicBrainzId: "test-001",
        name: "Test Metal Band",
        genre: "Heavy Metal",
        genres: ["Heavy Metal"],
        country: "United Kingdom",
        image: null,
        slug: null,
        formed: 2020,
        bio: "This is a test artist.",
        history: [],
        source: "api"
    }
       
    const allArtists = [
        ...artists.map((artist) => ({
            ...artist,
            genres: [artist.genre]
        }))
        
    ]

    const filteredArtists = allArtists.filter((artist) => {
        const matchesSearch = artist.name
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesGenre = 
            selectedGenre === "All" ||
            artist.genre?.includes(selectedGenre) ||
            artist.genre === selectedGenre

        const matchesLetter =
            selectedLetter === "All" ||
            artist.name.toLowerCase().startsWith(selectedLetter.toLowerCase())

        return matchesSearch && matchesGenre && matchesLetter
    })
   
    

    const sortedArtists = [...filteredArtists].sort((a,b) => 
    a.name.localeCompare(b.name))

    const [currentPage, setCurrentPage] = useState(1)
    const artistsPerPage = 6
    const indexOfLastArtist = currentPage * artistsPerPage
    const indexOfFirstArtist = indexOfLastArtist - artistsPerPage
    const currentArtists = (sortBy === "default" ? filteredArtists : sortedArtists).slice(
        indexOfFirstArtist,
        indexOfLastArtist
    )
    const totalPages = Math.ceil(
        (sortBy === "default" ? filteredArtists : sortedArtists).length / artistsPerPage
    )
    const pageNumbers = Array.from(
        {length: totalPages },
        (_, index) => index + 1
    )

    const visibleArtistIds = currentArtists
    .map((artist) => artist.id)
    .join(",")


    useEffect(() => {
        async function fetchArtistImages() {
            const artistsToLoad = currentArtists.filter(
                (artist) =>
                    !Object.prototype.hasOwnProperty.call(
                        artistImages,
                        artist.id
                    )
            )

            for (const artist of artistsToLoad) {
                try {
                    const deezerArtist = await searchArtist(artist.name)

                    const image = deezerArtist?.picture_xl || null

                    setArtistImages((prevImages) => ({
                        ...prevImages,
                        [artist.id]: image
                    }))
                } catch (error) {
                    console.error(
                        `Failed to load image for ${artist.name}`,
                        error
                    )
                    setArtistImages((prevImages) => ({
                        ...prevImages,
                        [artist.id]: null
                    }))
                }
            }
        }
        fetchArtistImages()
    }, [visibleArtistIds])

    const visiblePages = []

    if (totalPages <= 5) {
        for (let i = 1; i <= totalPages; i++) {
            visiblePages.push(i)
        }
    } else if (currentPage <= 3) {
        visiblePages.push(1, 2, 3, "...", totalPages)
    } else if (currentPage >= totalPages - 2) {
        visiblePages.push(1, "...", totalPages - 2, totalPages - 1, totalPages)
    } else {
        visiblePages.push(
            1,
            "...",
            currentPage - 1,
            currentPage,
            currentPage + 1,
            "...",
            totalPages
        )
    }
    return (
        <section className="artists-page">

            <h1>All Artists</h1>
           
            <div className="alphabet-index">
                <button onClick={() => {
                    setSelectedLetter("All")
                    setCurrentPage(1)
                }}>
                    All
                </button>

                {alphabet.map((letter) => (
                    <button
                        key={letter}
                        onClick={() => {
                        setSelectedLetter(letter)
                        setCurrentPage(1)
                    }}
                    disabled={!allArtists.some((artist) => 
                        artist.name.toUpperCase().startsWith(letter)
                    )}
                        className={selectedLetter === letter ? "active-letter" : ""}
                    >
                        {letter}

                    </button>
                    
                ))}
                 
            </div>

            <div className="artists-controls">
            <input 
                type="text"
                placeholder="search artists..."
                value={search}
                onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
            }}
            />

            <select
                value={selectedGenre}
                onChange={(event) => {
                    setSelectedGenre(event.target.value)
                    setCurrentPage(1)
                }}
            >
                <option value="All">All Genres</option>
                <option value="Heavy Metal">Heavy Metal</option>
                <option value="Thrash Metal">Thrash Metal</option>
                <option value="Nu Metal">Nu Metal</option>
                <option value="Black Metal">Black Metal</option>
                <option value="Doom Metal">Doom Metal</option>
                <option value="Death Metal">Death Metal</option>

            </select>

            <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            >
                <option value="default">Default</option>
                <option value="name">Name (A - Z)</option>
            </select>
            </div>
            <p className="artists-count">
                Showing {filteredArtists.length} Artists
            </p>

            {filteredArtists.length === 0 ? (
                <p className="no-artists">No Artists Found</p>
            ) : (

                <div className="artists-grid">

                {currentArtists.map((artist) => (
                <div className="artist-card" key={artist.id}>
                   {(artist.image || artistImages[artist.id]) ? (
    <img
        src={artist.image || artistImages[artist.id]}
        alt={artist.name}
        onError={(event) => {
            if (
                artist.image &&
                artistImages[artist.id] &&
                event.currentTarget.src !== artistImages[artist.id]
            ) {
                event.currentTarget.src = artistImages[artist.id]
            } else {
                event.currentTarget.style.display = "none"
            }
        }}
    />
) : (
    <div className="artist-image-placeholder">
        No image Available
    </div>
)}
                <h3>{artist.name}</h3>
                <p>{artist.genre}</p>
                <p>{artist.country}</p>


                <Link
                    to={
                        artist.source === "api"
                        ? `/artist/${artist.musicBrainzId}`
                        : `/artists/${artist.slug}`
                    }
                >
                    View Details
                </Link>

                </div>
                
            ))}
            <div className="pagination">

                <button onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}>
                    Previous
                </button>

                <span>
                    page {currentPage} of {totalPages}
                </span>

                {visiblePages.map((number, index) => (
                    number === "..." ? (
                        <span key={`dots-${index}`} className="pagination-dots">
                            ...
                        </span>
                    ) : (
                        <button
                            key={number}
                            className={currentPage === number ? "active-page" : ""}
                            onClick={() => setCurrentPage(number)}
                            >
                            {number}
                        </button>
                    )
                ))}
                <button onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}>
                    Next
                </button>
            </div>

            </div>
                
            )}
            

      
        </section>
    )
}
export default Artists