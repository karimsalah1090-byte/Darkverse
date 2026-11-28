// import artists from "../data/artists"
// import albums from "../data/albums"
// import "./Albums.css"
// import { useState, useMemo, useEffect } from "react"
// import "../components/Pagination.css"
// import AlbumCard from "../components/AlbumCard"
// import { getAlbumDetails, getAlbumsForArtists } from "../api/deezer"
// import { findDuplicateAlbums, analyzeDuplicateAlbums } from "../utils/albumProcessing"

// function Albums() {
//     const [search, setSearch] = useState("")
//     const [selectedGenre, setSelectedGenre] = useState("All")
//     const [sortBy, setSortBy] = useState("default")
//     const [deezerAlbums, setDeezerAlbums] = useState([])
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState("")

//     const allAlbums = useMemo(() => {
//         return deezerAlbums.map((album) => ({
//             ...album,
//             cover: album.cover_medium,
//             year: Number(album.release_date?.slice(0, 4)) || 0
//         }))
        
//     },[deezerAlbums])

//     useEffect(() => {
//         async function fetchAlbums() {
//             try {
//                 setLoading(true)
//                 setError("")

//                 const data = await getAlbumsForArtists(artists)
//                 const duplicates = findDuplicateAlbums(data)
//                 console.log("Duplicate Details", duplicates)
//                 setDeezerAlbums(data)

//                 const albumGroups = data.reduce((groups, album) => {
//                     const title = album.title.toLowerCase()

//                     if (!groups[title]) {
//                         groups[title] = []
//                     }

//                     groups[title].push({
//                         title: album.title,
//                         artist: album.artistName,
//                         id: album.id,
//                         nb_tracks: album.nb_tracks
//                     })

//                     return groups
//                 }, {})


//                 const classifiedDuplicates = await analyzeDuplicateAlbums(duplicates)

//                 classifiedDuplicates.forEach(album => {
   
//         })


//                 const testAlbum = await getAlbumDetails(428391407)

//                 const secondAlbum = await getAlbumDetails(423766937)


//                 setDeezerAlbums(data)
//             } catch (error) {
//                 setError(error.message)
//             } finally {
//                 setLoading(false)
//             }
//         }
//         fetchAlbums()
//     },[])


//     const filteredAlbums = useMemo(() => {
//         return allAlbums.filter((album) => 
//         (
//             album.title.toLowerCase().includes(search.toLowerCase())||
//             album.artistName.toLowerCase().includes(search.toLowerCase())
//         ) && 
//         (selectedGenre === "All" || album.genre === selectedGenre)
//         )
//     },[allAlbums, search, selectedGenre]) 


//     const sortedAlbums = useMemo(() => {
//         return [...filteredAlbums].sort((a,b) => {
//             if (sortBy === "name") {
//                 return a.title.localeCompare(b.title)
//             }
//             if(sortBy === "year") {
//                 return a.year - b.year
//             }
//             return 0
//         })
//     }, [filteredAlbums,sortBy])


//     const [currentPage, setCurrentPage] = useState(1)
//     const albumsPerPage = 12

//     const indexOfLastAlbum = currentPage * albumsPerPage
//     const indexOfFirstAlbum = indexOfLastAlbum - albumsPerPage

//     const currentAlbums = sortedAlbums.slice(
//         indexOfFirstAlbum,
//         indexOfLastAlbum
//     )
//     const totalPages = Math.ceil(sortedAlbums.length / albumsPerPage)

//     const pageNumbers = Array.from(
//         { length: totalPages },
//         (_, index) => index + 1
//     )
    
//     return (
//         <section className="albums-page">
//             <h1>Explore Metal Albums</h1>

//             <div className="albums-controls">

//             <input 
//                 type="text"
//                 value={search}
//                 placeholder="Search albums or artists"
//                 onChange={(event) => setSearch(event.target.value)}
//             />

//             <select
//                 value={selectedGenre}
//                 onChange={(event) => setSelectedGenre(event.target.value)}
//             >
//                 <option value="All">All Genres</option>
//                 <option value="Heavy Metal">Heavy Metal</option>
//                 <option value="Thrash Metal">Thrash Metal</option>
//                 <option value="Black Metal">Black Metal</option>
//                 <option value="Doom Metal">Doom Metal</option>
//                 <option value="Death Metal">Death Metal</option>
//                 <option value="Nu Metal">Nu Metal</option>
                
//             </select>

//             <select
//                 value={sortBy}
//                 onChange={(event) => setSortBy(event.target.value)}
//             >
//                 <option value="default">Default</option>
//                 <option value="name">Sort by Name</option>
//                 <option value="year">Sort by Year</option>

//             </select>
//             </div>

//             <div className = "albums-grid">

//                 {currentAlbums.map((album) => (
                    
//                     <AlbumCard key={album.id} album={album}/>
                    
//                 ))}
//             </div>

//                 <div className="pagination">
//                     <button
//                         onClick={() => setCurrentPage(currentPage -1)}
//                         disabled={currentPage === 1}
//                     >
//                         Previous
//                     </button>
//                         {pageNumbers.map((number) => (
//                         <button
//                             key={number}
//                             onClick={() => setCurrentPage(number)}
//                             className={currentPage === number ? "active" : ""}
//                         >
//                             {number}
//                         </button>
//                         ))}

//                         <button
//                             onClick={() => setCurrentPage(currentPage + 1)}
//                             disabled={currentPage === totalPages}
//                         >
//                             Next
//                     </button>

//             </div>
//         </section>
//     )
// }
// export default Albums



