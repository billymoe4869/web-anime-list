import { authUserSession } from "@/app/service/service-auth" 
import Image from "next/image"
import Link from "next/link"



const page = async () => {
    const user = await authUserSession()
    
    return (
        <div className="mt-8 flex flex-col justify-center items-center gap-3">
            <h5 className="text-2xl font-bold">Welcome, {user?.name}</h5>
            <Image src={user?.image} alt="..." width={150} height={160} />
            <div className="py-8 flex flex-wrap gap-4">
                <Link 
                    href="/users/dashboard/collections"
                    className="bg-cyan-500 py-3 px-3 rounded-full font-bold "
                >My Collections
                </Link>
                <Link 
                    href="/users/dashboard/comments"
                    className="bg-cyan-500 py-3 px-3 rounded-full font-bold "
                >My Comments
                </Link>
                
            </div>
        </div>
    )
}

export default page