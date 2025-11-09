import Link from "next/link";
import InputSearch from "./InputSearch";
import UserButton from "./UserButton";

const NavBar = () => {
    return (
        <header className="bg-blue-600">
            <div className="flex md:flex-row flex-col justify-between p-4 gap-2" >
                <Link href="/" className="font-bold text-2xl
                                            text-white
                                            tracking-tight
                                            hover:text-black
                                            transition-colors duration-200"
                >AnimeList</Link>
                <div className="flex md:flex-row flex-col justify-between gap-4">
                    <InputSearch />
                    <UserButton />
                </div>
            </div>
        </header>
    )
}
export default NavBar