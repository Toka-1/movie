import { Footer } from "../_components/foooter";
import { Header } from "../_components/header";
import { MovieList } from "../_components/movieList";
import { PaginationDemo } from "../_components/pagi";

export default function Home() {
  return (
    <div className="flex flex-col w-full h-screen">
      <section className="flex flex-col w-[1440px] mx-auto gap-6">
        <Header />
        <div className="flex flex-col gap-13"></div>
        <MovieList genre="Popular" seeMoreShow={false} />
      </section>
      <PaginationDemo />

      <Footer />
    </div>
  );
}
