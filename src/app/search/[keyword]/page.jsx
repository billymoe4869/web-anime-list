import AnimeList from "@/app/components/AnimeList";
import Header from "@/app/components/AnimeList/headFoot/Header";
import Footer from "@/app/components/AnimeList/headFoot/Footer";
import { getAnimeResponse } from "@/app/service/service-api";

const Page = async ({params}) => {
  const keyword = params.keyword
  const decodeKeyword = decodeURI(keyword)
  if(!keyword) return
  const searchAnime = await getAnimeResponse("anime", `q=${decodeKeyword}`)


  return (
    <>
    
    <section>
      <Header title={`hasil pencarian ${decodeKeyword}...`} />
      <AnimeList api={searchAnime} />
    </section>

    </>
  );
}
export default Page