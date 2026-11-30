import { useEffect, useState } from "react"
import { getMetalInjectionReviews} from "../api/reviewsApi"
import "./Reviews.css"

function Reviews() {
    const [reviews, setReviews] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchReviews() {
            try {
                const data = await getMetalInjectionReviews()
                setReviews(data)
                setError(null)
                
            } catch(error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        fetchReviews()

        const interval = setInterval(fetchReviews, 5 * 60 * 1000)
        return () => clearInterval(interval)
    },[])

    if (loading) return <p>Loading Reviews...</p>
    if (error) return <p>{error}</p>

    return (
        <section className="reviews-page">
            <h1>Latest Reviews</h1>

            <div className="reviews-container">
                {reviews.map((review, index) => (
                    <article className="review-card" key={review.link || index}>
                        <img src={review.image} alt={review.title}/>
                        <h2>{review.title}</h2>
                        {review.artists && (
                            <span className="review-artist">
                                {review.artists}
                            </span>
                        )}
                        <p>{review.excerpt}</p>
                        {review.pubDate && (
                            <time>
                                {new Date(review.pubDate).toLocaleDateString("en-GB")}
                            </time>
                        )}
                        <span>By {review.creator}</span>
                        <a href={review.link} target="_blank" rel="noreferrer">
                            Read review

                        </a>
                    </article>
                ))}
            </div>
        </section>
    )
}
export default Reviews