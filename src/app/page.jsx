import AnimeList from "@/app/components/AnimeList";
import Header from "@/app/components/AnimeList/headFoot/Header";
import Footer from "@/app/components/AnimeList/headFoot/Footer";
import { getAnimeResponse, getNestedAnimeResponse } from "@/app/service/service-api";

const Page = async () => {

  const topAnime = await getAnimeResponse("top/anime", "limit=8")
  let recommendedAnime = await getNestedAnimeResponse("recommendations/anime", "entry")
  recommendedAnime = { data: recommendedAnime.sort(() => Math.random() - 0.5).slice(0, 8) }

  return (
    <>
    {/* popular anime */}
    <section>
      <Header title="Popular" />
      <AnimeList api={topAnime} />
      <Footer linkHref="/popularAll" linkTitle="see all items" />
    </section>

    {/* anime terbaru */}
    <section>
      <Header title="Recommended" />
      <AnimeList api={recommendedAnime} />
      <Footer linkHref="/recommendedAll" linkTitle="see all items" />
    </section>
    </>



  );
}
export default Page