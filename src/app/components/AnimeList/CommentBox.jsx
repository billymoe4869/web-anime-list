import prisma from "@/app/service/prisma"
import React from "react"

const CommentBox = async ({anime_mal_id}) => {
    const comment = await prisma.comment.findMany({where: {anime_mal_id}})
   
    return (
        <div className="grid grid-cols-4 gap-4 mb-4">
            {comment.map(c => {
                return (
                    <div key={c.id} className="bg-white text-black p-4">
                        <p className="font-bold">{c.username}</p>
                        <p className="text-sm ">{c.comment}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default CommentBox