"use client"
import { ArrowBendUpLeftIcon } from "@phosphor-icons/react"
import { useRouter } from "next/navigation"

const Header = ({title}) => {
    const router = useRouter()
    const handleBack = (event) => {
        event.preventDefault()
        router.back()
    }

    return (
        <div>
            <div className="flex justify-between mb-4 m-2"> 
                <button onClick={handleBack} className="cursor-pointer hover:text-blue-500"><ArrowBendUpLeftIcon size={32} /></button>
                 <h3 className="text-2xl font-bold">{title}</h3>
            </div>
        </div>
    )
}

export default Header