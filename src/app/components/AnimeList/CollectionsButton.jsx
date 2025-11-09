"use client"

import React, { useState } from "react"

const CollectionsButton = ({anime_mal_id, user_email, anime_title, image_url}) => {
    const [isCreated, setIsCreated] = useState(false)

    const handleButton = async (e) => {
        e.preventDefault()
        const data = {anime_mal_id, user_email, anime_title, image_url}

        const response = await fetch("/api/v1/collections" , {
            method: "POST",
            body: JSON.stringify(data)
        })
        const collections = await response.json()
        if(collections.isCreated) {
            setIsCreated(true)
        }
        return
    }

    return (
        <>
        {isCreated
        ? 
        <p>berhasil Ditambahkan Ke Koleksi</p>
        :
        <button onClick={handleButton} className="px-2 py-1 bg-blue-500 cursor-pointer">Add To Collections</button>
        }
        </>

    )
}

export default CollectionsButton