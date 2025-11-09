const Pagination = ({page, maxPage, setPage}) => {

    const scrollToTop = () => {
        scrollTo({
            behavior: "smooth",
            top: 0
        })
    }

    const nextPage = () => {
        setPage((state) => state + 1)
        scrollToTop()
    }
    const prevPage = () => {
        if(page < 1 ) 
        setPage((state) => state - 1)
        scrollToTop()
    }


    return (
        <div className="flex justify-center items-center py-4 gap-4">
            <button onClick={prevPage} className="transition-all hover:text-blue-400">Prev</button>
            <p>{page} of {maxPage}</p>
            <button onClick={nextPage} className="transition-all hover:text-blue-400">Next</button>
        </div>
    )
}

export default Pagination