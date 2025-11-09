"use client"

import React, { useEffect, useState } from "react";
import HeaderMenu from "@/app/components/utilities/HeaderMenu";
import Pagination from "@/app/components/utilities/Pagination";
import AnimeList from "@/app/components/AnimeList";
import { getAnimeResponse } from "@/app/service/service-api";

const Page = () => {
    const [page, setPage] = useState(1);
    const [recommendedAnime, setRecommendedAnime] = useState({
        data: [],
        pagination: {}
    });

    const fetchingData = async () => {
        const data = await getAnimeResponse("recommendations/anime", `page=${page}`);
        setRecommendedAnime({
            data: data.data.flatMap((item) => item.entry || []).slice(0, 12),
            pagination: data.pagination
        });
    };

    useEffect(() => {
        fetchingData();
    }, [page]);

    return (
        <>
            <HeaderMenu title={`Recommended Anime #${page}`} />
            <AnimeList api={recommendedAnime} />
            <Pagination 
                page={page} 
                maxPage={recommendedAnime.pagination?.last_visible_page}
                setPage={setPage}
            />
        </>
    );
};

export default Page;
