"use client"
import { FileSearchIcon } from "@phosphor-icons/react/dist/ssr"
import { useRouter } from "next/navigation"



const Page = () => {
    const router = useRouter()

    return (
        <div className="min-h-screen max-w-xl mx-auto flex justify-center items-center">
            <div className="flex justify-center items-center gap-2 flex-col">
                <FileSearchIcon size={32} className="text-red-500" />
                <h3 className="text-2xl">Page Not Found Bro, Sorry!</h3>
                <button onClick={() => router.back()} className="underline hover:text-red-500 transition-all duration-300">Back</button>
            </div>
        </div>
    )
}

export default Page