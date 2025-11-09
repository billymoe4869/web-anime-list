import Link from "next/link"

const Footer = ({linkHref, linkTitle}) => {
    return(
        <div className="text-center p-5">
        <Link href={linkHref} className="text-l underline hover:text-indigo-500 transition-all" >{linkTitle}</Link>
      </div>
    )
}
export default Footer