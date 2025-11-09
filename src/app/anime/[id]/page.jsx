import { getAnimeResponse } from "@/app/service/service-api"
import Image from "next/image"
import VideoPlayer from "@/app/components/utilities/VideoPlayer"
import CollectionsButton from "@/app/components/AnimeList/CollectionsButton"
import { authUserSession } from "@/app/service/service-auth"
import prisma from "@/app/service/prisma"
import CommentInput from "@/app/components/AnimeList/CommentInput"
import CommentBox from "@/app/components/AnimeList/CommentBox"


const Page = async ({ params }) => {
    const {id} = await params
    const anime = await getAnimeResponse(`anime/${id}`)
    const user = await authUserSession()
    const collections = await prisma.collections.findFirst({
        where: {user_email: user?.email, anime_mal_id: id}
    })
   

    return (
        <>
            <div className="pt-4 px-4">
                <h3 className="text-xl font-semibold text-white">
                    {anime.data?.title} - {anime.data?.year}
                </h3>
                {!collections && user && <CollectionsButton anime_mal_id={id} user_email={user?.email} anime_title={anime.data?.title} image_url={anime.data?.images.webp.image_url}/>}
                
            </div>

            {/* Grid layout untuk box info */}
            <div className="pt-4 px-4 ">
                <div className="flex gap-3 overflow-x-auto pb-3 md:grid md:grid-cols-6 md:overflow-visible">
                    {[
                        { label: "RANK", value: anime.data?.rank },
                        { label: "SCORE", value: anime.data?.score },
                        { label: "RATING", value: anime.data?.rating },
                        { label: "EPISODES", value: anime.data?.episodes },
                        { label: "DURATION", value: anime.data?.duration },
                        { label: "MEMBERS", value: anime.data?.members },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="bg-blue-500 text-white rounded-xl shadow-md p-3 flex flex-col justify-center items-center hover:scale-105 hover:bg-blue-600 transition-transform duration-300 w-36 flex-shrink-0"
                        >
                            <h3 className="font-bold text-sm">{item.label}</h3>
                            <p className="text-black bg-white rounded-md px-2 py-1 mt-1 text-sm font-medium w-full text-center">
                                {item.value}
                            </p>
                        </div>
                    ))}
                </div>

            </div>

            <div className="pt-4 px-4 flex sm:flex-nowrap flex-wrap gap-2">
                <Image
                    src={anime.data?.images.webp.image_url }
                    alt={anime.data?.images.jpg.image_url}
                    width={250}
                    height={250}
                    className="w-full rounded object-cover "
                />
                <p className="text-justify text-xl">{anime.data?.synopsis}</p>
            </div>
            <div className="p-4">
                    <h3 className="mb-3 text-2xl">Komentar Penonton</h3>
                    <CommentBox anime_mal_id={id} />

                    {user && <CommentInput anime_mal_id={id} user_email={user?.email} username={user?.name} anime_title={anime.data?.title}/> }
                    
            </div>
            <div>
                <VideoPlayer youtubeId={anime.data?.trailer.youtube_id}/>
            </div>
        </>
    )
}

export default Page