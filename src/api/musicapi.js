import artists from "../data/artists"
import metalGenres from "../data/metalGenres"

export async function getArtists(searchTerm, limit = 100, offset = 0) {
    
    const BASE_URL = "https://musicBrainz.org/ws/2"

    const response = await fetch(
        `${BASE_URL}/artist/?query=${encodeURIComponent(searchTerm)}&fmt=json&limit=${limit}&offset=${offset}`        

    )
    if(!response.ok) {
        throw new Error ("failed to fetch artists")
    }
    const data = await response.json()

    return { 
        artists:data.artists.filter(
            (artists) => artists.type === "Group"
        ),
        count: data.count,
        offset: data.offset
    }
    
}


export async function getArtistById(musicBrainzId) {

const BASE_URL = "https://musicbrainz.org/ws/2"

const response = await fetch(
`${BASE_URL}/artist/${musicBrainzId}?inc=tags+artist-rels&fmt=json`
)

if (!response.ok) {
    console.log("MusicBrainz Status:", response.status);
    console.log("MusicBrainz Status Text:", response.statusText);
    throw new Error (`MusicBrainz Error: ${response.status} - ${response.statusText}`)
}

const data = await response.json()

return data

}

export async function getAllMetalArtists() {
    const allArtists = new Map()

    for (const genre of metalGenres) {
        const data = await getArtists(
            `type:group AND tag:"${genre.tag}"`, 100, 0)

        data.artists.forEach((artist) => {
            if (allArtists.has(artist.id)) {
                const existingArtist = allArtists.get(artist.id)

                if (!existingArtist.genres.includes(genre.name)) {
                    existingArtist.genres.push(genre.name)
                }
            } else {
                allArtists.set(artist.id, {
                    ...artist,
                    genres: [genre.name],
                    reviewStatus: "pending"
                })
            }
        })

        await new Promise((resolve) => setTimeout(resolve, 1100))
    }
    return Array.from(allArtists.values())
}

export async function getArtistImage(artistName) {
    const BASE_URL = "https://commons.wikimedia.org/w/api.php"
    
    
    const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch:`${artistName} band`,
        gsrnamespace: "6",
        gsrlimit: "5",
        prop: "imageinfo",
        iiprop: "url",
        iiurlwidth: "500",
        format: "json",
        origin: "*"
        
    })    
    
    const response = await fetch (`${BASE_URL}?${params}`)

    if (!response.ok) {
        throw new Error("failed to fetch artist image")
    }
    const data = await response.json()
    console.log("Wikimedia Response:", data)
    const pages = data.query?.pages

    if (!pages) return null

    const images = Object.values(pages);

    console.log("Thumb URL:", images[0]?.imageinfo?.[0]?.thumburl);

    return images[0]?.imageinfo?.[0]?.thumburl || null;

}
