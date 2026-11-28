// import Hero from "./components/Hero";
import Home from "./pages/Home"
import {Routes,Route} from 'react-router-dom'
// import FeaturedArtists from "./components/FeaturedArtists"
import ArtistDetails from "./pages/ArtistDetails";
import Artists from "./pages/artists"
import Genres from "./pages/Genres"
import Navbar from "./components/navbar-temp"
import GenreDetails from "./pages/GenreDetails"
import "./App.css";
// import Albums from "./pages/Albums"
import SearchResults from "./pages/SearchResults"
import ApiTest from "./pages/ApiTest"
// import AlbumDetails from "./pages/AlbumDetails"
import Lyrics from "./pages/Lyrics"
import LyricsDetails from "./pages/LyricsDetails"
import News from "./pages/News"
import Reviews from "./pages/Reviews"

function App() {
  return (
    <>
     <Navbar /> 
    {/* <Hero/> */}
    {/* <FeaturedArtists /> */}
    <Routes>
      <Route path="/search" element={<SearchResults />}/>
      {/* <Route path="/albums" element={<Albums />}/> */}
      {/* <Route path="/albums/:albumId" element={<AlbumDetails />}/> */}
      <Route path ="/artists" element={<Artists />}/>
      <Route path="/" element={<Home />}/>
      <Route path="/artists/:slug" element= {<ArtistDetails/>} />
      <Route path="/genres" element={<Genres />}/>
      <Route path="/genres/:genreId" element={<GenreDetails />}/>
      <Route path="/api-test" element={<ApiTest />}/>
      <Route path="/artist/:musicBrainzId" element={<ArtistDetails />} />
      <Route path="/news" element={<News />} />
      <Route path="/reviews" element={<Reviews />}/>

      
    </Routes>
    </>
  )
}
export default App