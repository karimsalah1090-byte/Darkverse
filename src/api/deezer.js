const BASE_URL = "/deezer"

export async function searchArtist(artistName) {
    const response = await fetch(
        `${BASE_URL}/search/artist?q=${encodeURIComponent(artistName)}`
    )
    if (!response.ok) {
        throw new Error("failed to fetch artist")
    }
    const data = await response.json()

    return (
        data.data?.find(
            artist => 
                artist.name.trim().toLowerCase() ===
                artistName.trim().toLowerCase()
        ) || null
    )
}

export async function getArtistsByGenre(genreId, index = 0) {
    const response = await fetch(
        `${BASE_URL}/genre/${genreId}/artists?limit=100&index=${index}`
    )
    if (!response.ok) {
        throw new Error("failed to fetch artists")
    }
    const data = await response.json()

    if (data.error) {
        throw new Error(data.error.message)
    }
    return data
}
export async function getArtistAlbums(artistId) {
    let albums = []
    let nextUrl = `${BASE_URL}/artist/${artistId}/albums?limit=100`

    while (nextUrl) {
        const response = await fetch(nextUrl)
    
    if (!response.ok) {
        throw new Error("failed to fetch albums")
    }
    const data = await response.json()
    if(data.error) {
        throw new Error(data.error.message)
    }
    albums = [...albums, ...(data.data || [])]

    nextUrl = data.next
    ? data.next.replace("https://api.deezer.com", BASE_URL)
    : null
}
return {
    albums,
    total: albums.length
}}

export async function getAlbumDetails(albumId) {
    const response = await fetch(`${BASE_URL}/album/${albumId}`)

    if (!response.ok) {
        throw new Error("Failed to fetch Album details")
    }

    const data = await response.json()

    if (data.error) {
        throw new Error(data.error.message)
    }

    return data
}

export async function getAlbumTracks(albumId) {
    const response = await fetch(
        `${BASE_URL}/album/${albumId}/tracks`
    )
    if (!response.ok) {
        throw new Error("Failed to fetch album tracks")
    }
    return await response.json()
}
export async function getArtistSongs(artist) {
    const deezerArtist = await searchArtist(artist.name)

    if (!deezerArtist) return []

    const { albums } = await getArtistAlbums(deezerArtist.id)

    const results = await Promise.all(
        albums.map(async (album) => {
            const data = await getAlbumTracks(album.id)

            return (data.data || []).map(song => ({
                ...song,
                artistName: artist.name,
                artistId: artist.id,
                albumId: album.id,
                albumTitle: album.title,
                albumCover: album.cover_medium,
                albumCoverBig: album.cover_big,
                year: album.release_date?.slice(0, 4)
            }))
        })
    )

    return results.flat()
}
export async function getAlbumsForArtists(artists) {
    const results = []
    const batchSize = 5

    for (let i = 0; i < artists.length; i += batchSize) {
        const batch = artists.slice(i, i + batchSize)

        const batchResults = await Promise.all(
            batch.map(async (artist) => {
                try {
                    const deezerArtist = await searchArtist(artist.name)

                    if (!deezerArtist) return []

                    const result = await getArtistAlbums(deezerArtist.id)

                    // console.log(
                    //     artist.name,
                    //     "Albums:",
                    //     result.total
                    // )

                    return result.albums.map((album) => ({
                        ...album,
                        artistName: artist.name,
                        artistId: artist.id,
                        genre: artist.genre
                    }))
                } catch (error) {
                    console.error(
                        `Failed to fetch albums for ${artist.name}:`,
                        error.message
                    )
                    return []
                }
            })
        )

        results.push(...batchResults.flat())
    }

    return results
}

// export async function getAlbumsForArtists(artists) {
//     const results = await Promise.all(
//         artists.map(async (artist) => {
//             const deezerArtist = await searchArtist(artist.name)

//             if (!deezerArtist) return []

//             const result = await getArtistAlbums(deezerArtist.id)
//             console.log(
//             artist.name,
//             "Albums:",
//             result.total
// )

//             return result.albums.map((album) => ({
//                 ...album,
//                 artistName: artist.name,
//                 artistId: artist.id,
//                 genre: artist.genre
//             }))
            
//         })
//     )
    
//     return results.flat()
    
// }