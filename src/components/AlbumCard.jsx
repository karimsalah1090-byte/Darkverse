import React from "react"
import { Link } from "react-router-dom"

function AlbumCard({album}) {
    return (
      <Link to={`/albums/${album.id}`} className="album-card">
        <img src={album.cover} alt={album.title}
            onError={(e) => {
              e.currentTarget.style.display = "none"
            }}
        />
        
        <h3>{album.title}</h3>
        <p>{album.artistName}</p>
      </Link>
    )
}
export default React.memo(AlbumCard)