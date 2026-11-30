export function parseRSS(xmlText) {
    const parser = new DOMParser()

    const xml = parser.parseFromString(
        xmlText,
        "text/xml"
    )

    const items = Array.from(
        xml.querySelectorAll("item")
    )
    function extractImage(html) {
        const parser = new DOMParser()
        const doc = parser.parseFromString(html || "", "text/html")

        return doc.querySelector("img")?.src || null
    }

    return items.map((item) => {
        return {
            title: item.querySelector("title")?.textContent,
            link: item.querySelector("link")?.textContent,
            pubDate: item.querySelector("pubDate")?.textContent,
            description: item.querySelector("description")?.textContent,
            content: item.getElementsByTagName("content:encoded")[0]?.textContent,
            image: extractImage(item.querySelector("description")?.textContent)
        }
    })
}

export async function getMetalInjectionNews() {
    const response = await fetch("/metal-injection/feed" , {
        cache: "no-store"
    })

    if(!response.ok) {
        throw new Error("failed to fetch Metal Injection News")
    }

    const xmlText = await response.text()

    return parseRSS(xmlText).map(news => ({
        ...news,
        source: "Metal Injection"
    }))
}

export async function getBlabbermouthNews() {
    const response = await fetch("/blabbermouth/feed", {
        cache: "no-store"
    })

    if(!response.ok) {
        throw new Error("Failed to fetch Blabbermouth News")
    }

    const xmlText = await response.text()

    return parseRSS(xmlText).map(news => ({
        ...news,
        source: "Blabbermouth"
    }))
}

export async function getAllNews() {
    const [metalInjectionNews, blabbermouthNews] = await Promise.all([
        getMetalInjectionNews(),
        getBlabbermouthNews()
    ])

    return [
        ...metalInjectionNews,
        ...blabbermouthNews
    ].sort((a, b) => {
        return new Date(b.pubDate) - new Date(a.pubDate)
    })
}
