import prisma from "@/app/service/prisma"

export async function POST(request) {
    const {anime_mal_id, user_email, anime_title, image_url} = await request.json()
    const data = {anime_mal_id, user_email, anime_title, image_url}
    


    const createCollections = await prisma.collections.create({ data })
    if(!createCollections) return Response.json({status: 500, isCreated: false})
        else return Response.json({status: 200, isCreated: true})
    
}