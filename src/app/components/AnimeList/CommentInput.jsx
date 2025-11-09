"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

const CommentInput = ({ anime_mal_id, user_email, username, anime_title }) => {
    const [comment, setComment] = useState("")
    const [isCreated, setIsCreated] = useState(false)

    const router = useRouter()

    const handleInput = (e) => {
        setComment(e.target.value)
    }

    const handlePosting = async (e) => {
        e.preventDefault()
        const data = { anime_mal_id, user_email, comment, username, anime_title }

        const response = await fetch("/api/v1/comment", {
            method: "POST",
            body: JSON.stringify(data)
        })
        const postComment = await response.json()
        if (postComment.isCreated) {
            setIsCreated(true)
            setComment("")
            router.refresh()
        }
        return
    }

    return (
        <div className="flex flex-col gap-2">
            {isCreated && <p>postingan terkirim....</p>}
            <textarea onChange={handleInput} value={comment} className="w-full px-4 py-3 bg-white text-black" />
            <button onClick={handlePosting} className="cursor-pointer w-45 py-2 px-4 rounded-lg bg-sky-600">Posting Komentar</button>
        </div>
    )
}

export default CommentInput