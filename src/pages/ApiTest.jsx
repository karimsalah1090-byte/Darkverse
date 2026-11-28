import {getArtists, getArtistById, getAllMetalArtists, getArtistImage} from "../api/musicapi"
import {useState,useEffect, useCallback} from "react"
import {parseRSS} from "../api/newsApi"
import {getAllNews} from "../api/newsApi"

function ApiTest() {
    const [artists, setArtists] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [searchTerm, setSearchTerm] = useState("")
    const [totalCount, setTotalCount] = useState(0)
    const [activeSearch, setActiveSearch] = useState("metallica")
    const [currentPage, setCurrentPage] = useState(0)

    const [metalArtists, setMetalArtists] = useState(() => {
        return JSON.parse(localStorage.getItem("metalArtistReviews")) || []
    })

    const [metalLoading, setMetalLoading] = useState(false)
    const [metalError, setMetalError] = useState("")
    const limit = 100
    const offset = currentPage * limit
    const totalPages = Math.ceil(totalCount / limit)

    const approvedCount = metalArtists.filter((artist) => 
        artist.reviewStatus === "approved"
    ).length

    const rejectedCount = metalArtists.filter((artist) => 
        artist.reviewStatus === "rejected"
    ).length

    const pendingCount = metalArtists.filter((artist) => 
        artist.reviewStatus === "pending"
    ).length

  async function handleSearch() {

    if (!searchTerm.trim()) return
    if (loading) return

    setCurrentPage(0)
    setActiveSearch(searchTerm.trim())
}

async function testArtistById() {
    try {
        const data = await getArtistById(
            "65f4f0c5-ef9e-490c-aee3-909e7ae6b2ab"
        )
        console.log("Artist Data", data)
    } catch(error) {
        console.log(error.message)
    }
}

async function testAllMetalArtists() {
        
    try {
        setMetalLoading(true)
        setMetalError("")

        const data = await getAllMetalArtists()

        const savedReviews = JSON.parse(
            localStorage.getItem("metalArtistReviews") || "[]"
        )
         const reviewsMap = new Map(
            savedReviews.map((artist) => [artist.id, artist.reviewStatus])
        )
        const updatedArtists = data.map((artist) => ({
            ...artist,
            reviewStatus: reviewsMap.get(artist.id) || "pending"
        }))
        localStorage.setItem("metalArtistReviews",
            JSON.stringify(updatedArtists)
        )
        setMetalArtists(updatedArtists)


        setMetalArtists(updatedArtists)
        // setMetalArtists(data)
        console.log("All Metal Artists", data)
    } catch(error) {
        console.error("Metal Artists Error:", error)
        setMetalError(error.message)
    } finally {
        setMetalLoading(false)
    }
}
async function testArtistImage() {
    try {
        const image = await getArtistImage("iron maiden")
        console.log("Artist Image", image)
    } catch(error) {
        console.error(error)
    }
}

function updateReviewStatus(artistId, status) {
    setMetalArtists((prevArtists) => 
        prevArtists.map((artist) => 
            artist.id === artistId
                ? {...artist, reviewStatus: status}
                : artist
            )
        )
    }
    useEffect(() => {
        localStorage.setItem("metalArtistReviews",JSON.stringify(metalArtists))
    },[metalArtists])

const fetchArtists =useCallback(async (search) => {
    try {
        setLoading(true)
        setError("")
        setArtists([])

        const data = await getArtists(search, limit, offset)
        setArtists(data.artists)
        setTotalCount(data.count)

    } catch(error) {
        setError(error.message)
    } finally {
        setLoading(false)
    }
    },[limit, offset])
    useEffect(() => {
        fetchArtists(activeSearch)
    },[fetchArtists, activeSearch])

    async function testMetalInjectionRSS() {
        try {
            const response = await fetch("/metal-injection/feed")

            if (!response.ok) {
                throw new Error (`HTTP Error: ${response.status}`)
            }
            const data = await response.text()
            console.log("Metal Injection RSS", data)
        } catch(error) {
            console.error("Metal Injection RSS Error:", error)
        }
    }

    async function testBlabbermouthRSS() {
        try {
            const response = await fetch("/blabbermouth/feed")

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`)
            }

            const data = await response.text()
            console.log("Blackmouth RSS:", data)
        } catch(error) {
            console.error("Blabbermouth RSS Error:", error)
        }
    }

    async function testParseMetalNews() {
        try {
            const response = await fetch("/metal-injection/feed")
            const xmlText = await response.text()

            const news = parseRSS(xmlText)

            console.log("Parsed Metal News:", news)
            console.log("Total News:", news.length)
        } catch(error) {
            console.error("Parse RSS Error:", error)
        }
    }

    async function testAllNews() {
        try {
            const news = await getAllNews()

            const brokenExample = news.find(item => 
                item.source === "Blabbermouth" &&
                item.title.includes("JOE SATRIANI")
            )
            console.log("Blabbermouth image Test:", brokenExample)

            const blabbermouthNews = news.filter(
                item => item.source === "Blabbermouth"
            )
            console.log("Joe Satruiani Image", brokenExample?.image)


            console.log("Blabbermouth First Image:", blabbermouthNews[0]?.image)
            console.log("Blabbermouth First Description:", blabbermouthNews[0]?.description)

            console.log("All news", news)
            console.log("Total News:", news.length)
            console.log("first News Content:", news[0].content)
            console.log("first News Description:",news[0].description)
            console.log("First News Image:", news[0].image)

            console.table(
                news.slice(0, 10).map(item => ({
                    title: item.title,
                    source: item.source,
                    pubDate: item.pubDate
                }))
            
            )
        } catch(error) {
            console.error("Get All News Error:", error)
        }
    }



    return (
        <div>
            <input 
                type="text"
                placeholder="Search for a metal band..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} 
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleSearch()
                    }
                }}
            />

            <button onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage >= totalPages -1 || loading}
                >
                Next
            </button>

            <button onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 0 || loading}
                >
                Previous

            </button>
            <button onClick={handleSearch} disabled={loading}>
                {loading ? "Searching..." : "Search"}
            </button>

            <button onClick={() => setSearchTerm("")}>
                Clear
            </button>

            <button onClick={testArtistById}>
                Test Artist ID
            </button>

            <button onClick={testArtistImage}>
                Test Artist Image
            </button>

            <button onClick={testAllMetalArtists} disabled={metalLoading}>
                {metalLoading ? "Loading Metal Artists..." : "Load All Metal Artists"}
            </button>

            <button onClick={testMetalInjectionRSS}>
                Test Metal Injection RSS
            </button>

            <button onClick={testBlabbermouthRSS}>
                test Blabbermouth RSS
            </button>

            <button onClick={testParseMetalNews}>
                Test Parse Metal News
            </button>

            <button onClick={testAllNews}>
                Test All News
            </button>

            <p>Metal Artists Found: {metalArtists.length}</p>
            <p>Approved: {approvedCount}</p>
            <p>Rejected: {rejectedCount}</p>
            <p>Pending: {pendingCount}</p>
            {metalError && <p>{metalError}</p>}

            {metalArtists.slice(0, 20).map((artist) => (
                <div key ={artist.id}>
                    <h3>{artist.name}</h3>
                    <p>Genres: {artist.genres.join(", ")}</p>
                    <p>Status: {artist.reviewStatus}</p>

                    <button
                    type="button"
                    onClick={() => updateReviewStatus(artist.id, "approved")}>
                        Approve
                    </button>

                    <button 
                    type="button"
                    onClick={() => updateReviewStatus(artist.id, "rejected")}>
                        Reject
                    </button>
                </div>
            ))}


            <p>Total Results: {totalCount}</p>
            <p>Total Pages: {totalPages}</p>
            <p>
                showing {totalCount === 0 ? 0 : offset + 1}-
                 {offset + artists.length} of {totalCount} artists
            </p>
            <p>current Page {currentPage + 1}</p>

            {error && <p>{error}</p>}
            {loading ? (
                <p>Loading artist...</p>
            ): error ? (
                <p>{error}</p>
            ) : artists.length > 0 ? (
                artists.map((artist) => (
                    <div key={artist.id}>
                        <h2>{artist.name}</h2>
                        <p>Type: {artist.type}</p>
                        <p>Score: {artist.score}</p>
                        <p>Country: {artist.country}</p>
                    </div>
                ))
            ) : (
                <p>No artists found</p>
            )}
       
        </div>
    )
}
export default ApiTest