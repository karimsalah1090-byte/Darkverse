const BASE_URL = "/lrclib/api"

export async function getSongLyrics(song) {
    const duration = typeof song.duration === "string"
    ? song.duration.split(":").reduce(
        (total, part) => total * 60 + Number(part), 0
    )
    : song.duration

    const params = new URLSearchParams({
        artist_name: song.artistName,
        track_name: song.title,
        album_name: song.albumTitle,
        duration: String(duration)
    })

    const response = await fetch(
        `${BASE_URL}/get?${params.toString()}`
    )

    if (response.status === 404) return null

    if (!response.ok) {
        throw new Error("Failed to fetch lyrics")
    }
    const data = await response.json()

    return {
        plainLyrics: data.plainLyrics,
        syncedLyrics: data.syncedLyrics
    }
}
    
