import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import FeaturedArtists from "../components/FeaturedArtists"
import RecentlyViewed from "../components/RecentlyViewed"

function Home() {
    return (
        <>
        <Hero />
        <FeaturedArtists />
        <RecentlyViewed />
        </>
    )
}
export default Home