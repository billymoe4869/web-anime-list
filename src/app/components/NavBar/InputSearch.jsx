"use client"

import { MagnifyingGlass } from "@phosphor-icons/react"
import { useRouter } from "next/navigation"
import { useRef } from "react"

const InputSearch = () => {
    const searchRef = useRef()
    const router = useRouter()
    const handleSearch = (event) => {
        const keyword = searchRef.current.value
        if(!keyword || keyword.trim() == "") return
        event.preventDefault()
        router.push(`/search/${keyword}`)

    }

    return (
        <form onSubmit={handleSearch} className="relative">
            <input
                placeholder="Telusuri Nama Anime..."
                className=" w-full pl-4 pr-12 py-2 
                            rounded-full border border-gray-300 
                            bg-white shadow-sm 
                            text-gray-800 placeholder-gray-400
                            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 " 
                        
                ref={searchRef}
            />
            <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2
                            text-gray-500 hover:text-blue-600 
                            transition-colors duration-200"
            >
                <MagnifyingGlass size={24} />
            </button>
        </form>
    )
}
export default InputSearch