export default async function handler(req, res) {
    try {
        const path = Array.isArray(req.query.path)
            ? req.query.path.join("/")
            : req.query.path || ""

        const url = `https://blabbermouth.net/${path}`

        const response = await fetch(url)
        const xml = await response.text()

        return res
            .status(response.status)
            .setHeader("Content-Type", "application/rss+xml; charset=utf-8")
            .send(xml)

    } catch (error) {
        console.error("Blabbermouth Proxy Error:", error)

        return res.status(500).json({
            error: "Failed to fetch Blabbermouth RSS"
        })
    }
}