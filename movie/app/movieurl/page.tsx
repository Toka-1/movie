import Image from "next/image";
import { Footer } from "../_components/foooter";
import { Header } from "../_components/header";
import { MovieList } from "../_components/movieList";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white text-[#09090B]">
      <section className="flex flex-col w-full max-w-[1440px] mx-auto gap-8 flex-1 py-10 px-4 md:px-0">
        <Header />

        <div className="flex justify-between items-start mt-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-[36px] font-bold tracking-tight text-[#09090B]">
              Wicked
            </h1>
            <p className="text-[#71717A] text-[14px]">
              2024.11.20 · PG · 2h 40m
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[12px] font-medium text-[#71717A] uppercase tracking-wider">
              Rating
            </span>
            <div className="flex items-center gap-1">
              <Image src="/image/star.png" alt="star" width={20} height={20} />
              <div className="text-[18px] font-bold">
                6.9
                <span className="text-[#71717A] text-[14px] font-normal">
                  /10
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8 h-[428px] w-full">
          {/* Постер зураг: w-[290px] */}
          <div className="w-[290px] h-full relative rounded-lg overflow-hidden shrink-0">
            <Image
              src="/image/kino1.png"
              alt="Wicked Poster"
              fill
              className="object-cover"
            />
          </div>

          <div className="w-[760px] h-full relative rounded-lg overflow-hidden shrink-0">
            <Image
              src="/image/kino2.png"
              alt="Wicked Cover"
              fill
              className="object-cover"
            />

            <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full cursor-pointer hover:bg-white/30 transition-all">
              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <span className="text-black text-[12px] pl-0.5">▶</span>
              </div>
              <span className="text-[14px] font-medium">Play trailer 2:35</span>
            </div>
          </div>
        </div>

        {/* Төрлүүд (Genres) */}
        <div className="flex gap-2 mt-2">
          {["Fairy Tale", "Pop Musical", "Fantasy", "Musical", "Romance"].map(
            (genre, index) => (
              <span
                key={index}
                className="px-3 py-1 border border-gray-200 rounded-full text-[12px] font-medium text-[#09090B]"
              >
                {genre}
              </span>
            ),
          )}
        </div>

        <p className="text-[#09090B] text-[15px] leading-[24px] max-w-full mt-2">
          Elphaba, a misunderstood young woman because of her green skin, and
          Glinda, a popular girl, become friends at Shiz University in the Land
          of Oz. After an encounter with the Wonderful Wizard of Oz, their
          friendship reaches a crossroads.
        </p>

        <div className="flex flex-col w-full mt-4 text-[14px]">
          <div className="flex border-t border-gray-100 py-4 items-center">
            <span className="font-bold w-28 text-[#09090B]">Director</span>
            <span className="text-[#09090B]">Jon M. Chu</span>
          </div>
          <div className="flex border-t border-gray-100 py-4 items-center">
            <span className="font-bold w-28 text-[#09090B]">Writers</span>
            <span className="text-[#09090B]">
              Winnie Holzman · Dana Fox · Gregory Maguire
            </span>
          </div>
          <div className="flex border-t border-b border-gray-100 py-4 items-center">
            <span className="font-bold w-28 text-[#09090B]">Stars</span>
            <span className="text-[#09090B]">
              Cynthia Erivo · Ariana Grande · Jeff Goldblum
            </span>
          </div>
        </div>

        <div className="mt-6">
          <MovieList genre="More like this" limit={5} seeMoreShow={true} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
