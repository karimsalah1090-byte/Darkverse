import { useEffect, useState} from "react"
import { getAllNews } from "../api/newsApi"
import "../styles/News.css"

function News() {
    const [news, setNews] = useState([])

    const [currentPage, setCurrentPage] = useState(1)
    const newsPerPage = 9
    const indexOfLastNews = currentPage * newsPerPage
    const indexOfFirstNews = indexOfLastNews - newsPerPage
    const currentNews = news.slice(
        indexOfFirstNews,
        indexOfLastNews
    )
    const totalPages = Math.ceil(news.length / newsPerPage)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchNews() {
            try {
                const data = await getAllNews()
                setNews(data)
                setError(null)

            } catch(error) {
                setError(error.message)

            } finally {
                setLoading(false)
            }

        }
        fetchNews()

        const interval = setInterval(fetchNews, 5 * 60 *1000)
        return () => clearInterval(interval)
    }, [])

    if (loading) {
        return <p>Loading News...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <section className="news-page">

            <h1>Latest Metal News</h1>

            <p>Total News: {news.length}</p>

            <div className="news-grid">

                {currentNews.map((item, index) => (
                    <article className="news-card" key={`${item.source}-${index}`}>
                        <img src={item.image} alt={item.title}
                        onError={(e) => {
                            e.currentTarget.onerror = "null"
                            e.currentTarget.src = "news-placeholder.svg"
                        }} />


                        <div className="news-content">

                            <span>{item.source}</span>

                            <h2>{item.title}</h2>

                            <p>{new Date(item.pubDate).toLocaleDateString()}</p>

                            <a href={item.link} target="_blank" rel="noreferrer">
                                Read More
                            </a>
                        </div>

                    
                    </article>
                ))}
            </div>
                <div className="pagination">
                            <button 
                                onClick={() => setCurrentPage(prev => prev -1)}
                                disabled={currentPage === 1}
                                >
                                    Previous
                            </button>

                            {Array.from({ length: totalPages }, (_, index) => (
                                <button
                                    key={index + 1}
                                    className={currentPage === index + 1 ? "active-page": ""}
                                    onClick={() => setCurrentPage(index + 1)}>
                                        {index + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => setCurrentPage(prev => prev + 1)}
                                disabled={currentPage === totalPages}>
                                    Next

                            </button>
                        </div>

        </section>
    )
}
export default News