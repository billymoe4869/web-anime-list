export const getAnimeResponse = async (resource, query) => {
    const mainUrl = process.env.NEXT_PUBLIC_API_BASE_URL
    const response = await fetch(`${mainUrl}/${resource}?${query}`, {
        cache: "no-store",
        next: {revalidate: 0}
    })
    const anime = await response.json()
    return anime
}

export const getNestedAnimeResponse = async (resource, object) => {
    const response = await getAnimeResponse(resource)
    const nestedData = response.data.flatMap((item) => item[object] || [])
    return nestedData

} 

