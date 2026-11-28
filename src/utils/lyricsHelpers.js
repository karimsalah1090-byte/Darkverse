import songs from "../data/songs"
import lyrics from "../data/lyrics"
import albums from "../data/albums"
import artists from "../data/artists"


export const getSongDetails = (songid) => {

    const song = songs.find(
        song => song.id === Number(songid)
    )
    if (!song) return null

    const artist = artists.find(
        artist => artist.id === song.artistId
    )
    const album = albums.find(
        album => album.id === song.albumId
    )
    const songLyrics = lyrics.find(
        lyric => lyric.songId === song.id
    )

    return {
        ...song,
        artist,
        album,
        lyrics: songLyrics?.content || null
    }
}