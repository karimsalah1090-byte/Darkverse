export default async function handler(req, res) {
    try {
        const path = Array.isArray(req.query.path)
            ? req.query.path.join("/")
            : req.query.path || ""

        const query = new URLSearchParams(req.query)

        query.delete("path")

        const url = `https://api.deezer.com/${path}?${query.toString()}`

        const response = await fetch(url)

        const data = await response.json()

        return res.status(response.status).json(data)

    } catch (error) {
        console.error("Deezer API Error:", error)

        return res.status(500).json({
            error: "Failed to fetch Deezer API"
        })
    }
}