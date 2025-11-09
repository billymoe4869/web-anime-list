"use client"

import React, { useEffect, useState } from "react";
import HeaderMenu from "@/app/components/utilities/HeaderMenu";
import Pagination from "@/app/components/utilities/Pagination";
import AnimeList from "@/app/components/AnimeList";
import { getAnimeResponse } from "@/app/service/service-api";

const Page = () => {
    const [page, setPage] = useState(1)
    const [popularAnime, setPopularAnime] = useState([])

    const fetchingData = async () => {
        const data = await getAnimeResponse("top/anime", `page=${page}`)
        setPopularAnime(data)
    }

    useEffect(() => {
        fetchingData()
    }, [page])

    return (
        <>
            <HeaderMenu title={`Popular Anime #${page}`}/>
            <AnimeList api={popularAnime}/>
            <Pagination 
            page={page} 
            maxPage={popularAnime.pagination?.last_visible_page}
            setPage={setPage}
             />
        </>
    )
}

export default Page