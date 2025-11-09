import Image from "next/image"
import Link from "next/link"

const AnimeList = ({ api }) => {
  return (
    <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-2 gap-4 px-6">
      {api.data?.map((anime, index) => {
        return (
          <Link
            href={`/anime/${anime.mal_id}`}
            key={`${anime.mal_id}-${index}`}
            className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
          >
            <Image
              src={anime.images.webp.image_url || anime.data?.entry?.images?.webp?.image_url || "/fallback-image.jpg"}
              alt={anime.title || "No title" }
              width={350}
              height={350}
              className="w-full aspect-[2/3]  h-64 object-cover transform group-hover:scale-105 transition-transform duration-300"
            />

            {/* Overlay judul */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <h3 className="text-white font-semibold text-sm md:text-md group-hover:text-blue-400 transition-colors duration-200">
                {anime.title}
              </h3>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export default AnimeList

