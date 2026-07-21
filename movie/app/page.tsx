import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { Header } from "./_components/header";
import { Hero } from "./_components/hero";
import { MovieList } from "./_components/movieList";
import { Footer } from "./_components/foooter";
 const
export default function Home() {
  return (
    <div className="flex flex-col w-full h-screen">
      <section className="flex flex-col w-[1440px] mx-auto gap-6">
        <Header />
        <div className="flex flex-col gap-13">
          <Hero />
          <MovieList genre="Upcoming" seeMoreShow={true} url={"/upcomming"} />
          <MovieList genre="Popular" seeMoreShow={true} url={"/popular"} />
          <MovieList genre="Top Rated" seeMoreShow={true} url={"/toprated"} />
        </div>
      </section>
      <Footer />
    </div>
  );
}
