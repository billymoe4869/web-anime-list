import Image from "next/image"
import Link from "next/link"
import Header from "@/app/components/Dashboard/Header"
import { authUserSession } from "@/app/service/service-auth"
import prisma from "@/app/service/prisma"

const Page = async () => {
    const user = await authUserSession()
    const collections = await prisma.collections.findMany({
        where: { user_email: user.email }
    })


    return (
        <section className="mt-4 px-4 w-full">
            <Header title={"My Collections"} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {collections.map((collect, index) => {
                    
                    return (
                        <Link key={index} href={`/anime/${collect.anime_mal_id}`} className=" relative">
                            <Image src={collect.image_url} alt={collect.image_url} width={350} height={350} className="w-full" />
                            <div className="absolute bottom-0 flex justify-center items-center w-full bg-blue-500 h-16">
                                <h5 className="text-xl text-center">{collect.anime_title}</h5>
                            </div>
                        </Link>
                    )
                })}


            </div>
        </section>
    )
}

export default Page