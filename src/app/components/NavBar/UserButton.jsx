import Link from "next/link"
import {authUserSession} from "@/app/service/service-auth"

const UserButton = async () => {
    const user = await authUserSession();
    const actionLabel = user ? "Sign Out" : "Sign In"
    const acctionUrl = user ? "/api/auth/signout" : "/api/auth/signin"
    return (
        <div>
            {
                user ? <Link href="/users/dashboard" className="hover:text-black transitions-all duration-300">Dashboard</Link> : null
            }
            
            <Link href={acctionUrl} className="pt-3 px-4 hover:text-black transitions-all duration-300">{actionLabel}</Link>
        </div>
    )
}

export default UserButton