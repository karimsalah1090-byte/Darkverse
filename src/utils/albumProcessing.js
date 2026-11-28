
import { getAlbumDetails } from "../api/deezer"
export function findDuplicateAlbums(albums) {
    const albumGroups = albums.reduce((groups, album) => {
        const title = album.title.trim().toLowerCase()
        const artist = album.artistName.trim().toLowerCase()

        const key = `${artist}-${title}`

        if (!groups[key]) {
            groups[key] = []
        }
        groups[key].push(album)

        return groups
    },{})
    return Object.values(albumGroups).filter(
        group => group.length > 1
    )
}
export function classifyAlbum(album) {
    if (album.nb_tracks === 1) {
        return "single"
    }

    if (album.nb_tracks <= 6) {
        return "EP"
    }
    return "Album"
}

function createBatches(items, batchSize) {
    const batches = []

    for (let i = 0; i < items.length; i += batchSize) {
        batches.push(items.slice(i, i + batchSize))
    }

    return batches
}

export async function analyzeDuplicateAlbums(duplicates) {
    const albums = duplicates.flat()
    console.log("Analysis started:", albums.length)
    const batches =createBatches(albums, 5)

    const results = []

    for (const batch of batches) {
        console.log("Processing batch:", batch.length)
        const batchResults = await Promise.all(
            batch.map(async (album) => {
                try {
                    const details = await getAlbumDetails(album.id)

                    return {
                        ...album,
                        upc: details.upc,
                        release_date: details.release_date,
                        nb_tracks: details.nb_tracks,
                        duration: details.duration,
                        type: classifyAlbum(details)
                    }
                } catch (error) {
                    return {
                        ...album,
                        detailsError: error.message
                    }
                }
            })
        )
        results.push(...batchResults)
    }
    return results
}