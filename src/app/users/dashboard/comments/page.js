import Header from "@/app/components/Dashboard/Header"
import prisma from "@/app/service/prisma"
import { authUserSession } from "@/app/service/service-auth"
import Link from "next/link"
import React from "react"

const Page = async () => {
    const user = await authUserSession()
    const komen = await prisma.comment.findMany({ where: { user_email: user.email } })

  

    return (
        <section className="mt-4 px-4 w-full">
            <div className="grid grid-cols-1 gap-4">
                <Header title={"My comments"} />
                 {komen.length === 0 && 
                 (
                 <p className="text-xl font-bold">Kamu belum pernah berkomentar di anime manapun, silakan tinggalkan komen di anime yang anda sukai...</p>
                
                 )}
                {komen.map(c => {
                    return (
                        <Link href={`/anime/${c.anime_mal_id}`} key={c.id} className="bg-white text-black">
                            <p className="text-sm">{c.anime_title}</p>
                            <p className="italic text-sm">{c.comment}</p>
                        </Link>
                    )
                })}
            </div>
        </section>
    )
}

export default Page