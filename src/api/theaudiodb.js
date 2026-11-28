const BASE_URL = "https://www.theaudiodb.com/api/v1/json/123"

export async function searchArtist(artistName) {
    const response = await fetch(
        `${BASE_URL}/search.php?s=${encodeURIComponent(artistName)}`
    )
    if(!response.ok) {
        throw new Error("failed to fetch artist")
    }

    const data = await response.json()

    return data.artists?.[0] || null
}