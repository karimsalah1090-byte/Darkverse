// let reviewsPromise = null

export function parseReviewsRSS(xmlText) {
    const parser = new DOMParser()

    // let reviewsPromise = null

    const xml = parser.parseFromString(
        xmlText,
        "text/xml"
    )

    const items = Array.from(
        xml.querySelectorAll("item")
    )

    return items.map((item) => {
        return{
            title: item.querySelector("title")?.textContent,
            link: item.querySelector("link")?.textContent,
            creator: item.getElementsByTagName("dc:creator")[0]?.textContent,
            pubDate: item.querySelector("pubDate")?.textContent,
            image: item.getElementsByTagName("mi:image_url")[0]?.textContent,
            excerpt: item.getElementsByTagName("mi:excerpt")[0]?.textContent,
            categories: item.getElementsByTagName("mi:categories")[0]?.textContent,
            genre: item.getElementsByTagName("mi:genre")[0]?.textContent,
            artists: item.getElementsByTagName("mi:artists")[0]?.textContent
        } 
    })
}
export async function getMetalInjectionReviews() {
    const response = await fetch(
        "/metal-injection/category/reviews/feed"
    )
    

    

    if (!response.ok) {
        throw new Error("Failed to fetch Metal Injection Reviews")
    }
    const xmlText = await response.text()
    


    return parseReviewsRSS(xmlText)
    .filter(review => 
        /^(Album Review|EP Review|Revisit Review):/i.test(review.title)
    )

    .map(review => ({
        ...review,
        source: "Metal Injection"
    }))
}
