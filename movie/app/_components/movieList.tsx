import { ChevronRight } from "lucide-react";
import { MovieCard } from "./movieCard";
import Link from "next/link";

const movies = [
  { id: 1, name: "The Terminator", image: "/image/movie1.png", rating: 8.5 },
  {
    id: 2,
    name: "How To Train Your Dragon Live Action",
    image: "/image/movie2.png",
    rating: 8.5,
  },
  { id: 3, name: "The Terminator", image: "/image/movie3.png", rating: 8.5 },
  { id: 4, name: "The Terminator", image: "/image/movie4.png", rating: 8.5 },
  { id: 5, name: "The Terminator", image: "/image/movie5.png", rating: 8.5 },
  { id: 6, name: "The Terminator", image: "/image/movie6.png", rating: 8.5 },
  { id: 7, name: "The Terminator", image: "/image/movie7.png", rating: 8.5 },
  { id: 8, name: "The Terminator", image: "/image/movie8.png", rating: 8.5 },
  { id: 9, name: "The Terminator", image: "/image/movie9.png", rating: 8.5 },
  { id: 10, name: "The Terminator", image: "/image/movie10.png", rating: 8.5 },
];

export const MovieList = ({
  seeMoreShow,
  genre,
  limit = 10,
  url,
}: {
  seeMoreShow: boolean;
  genre: string;
  limit?: number;
  url?: string;
}) => {
  return (
    <section className="flex flex-col gap-10 w-full">
      <div className="flex justify-between items-center w-full">
        <p className="text-black text-3xl">{genre}</p>
        {seeMoreShow && (
          <div className="flex items-center gap-2">
            <a href={url}>see more</a>
            <ChevronRight />
          </div>
        )}
      </div>

      <div className="flex gap-8 flex-wrap justify-center">
        {movies.slice(0, limit).map((item) => (
          <MovieCard
            key={item.id}
            movieName={item.name}
            image={item.image}
            rating={item.rating}
          />
        ))}
      </div>
    </section>
  );
};
