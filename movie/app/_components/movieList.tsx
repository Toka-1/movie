import { ChevronRight } from "lucide-react";
import { MovieCard } from "./movieCard";

export const MovieList = ({
  seeMoreShow,
  genre,
  limit = 10,
  url,
  movies = [],
}: {
  seeMoreShow: boolean;
  genre?: string;
  limit?: number;
  url?: string;
  movies?: any[];
}) => {
  return (
    <section className="flex flex-col gap-3 sm:gap-6 w-full">
      {(genre || seeMoreShow) && (
        <div className="flex justify-between items-center w-full">
          {genre && (
            <p className="text-black dark:text-white text-base sm:text-2xl font-bold">
              {genre}
            </p>
          )}
          {seeMoreShow && (
            <a
              href={url}
              className="flex items-center gap-1 text-xs sm:text-sm text-gray-500 hover:underline"
            >
              see more
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}


      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 w-full">
        {movies.slice(0, limit).map((item) => (
          <MovieCard
            key={item.id}
            movieName={item.title}
            image={item.poster_path}
            rating={item.vote_average || 0}
            id={item.id}
          />
        ))}
      </div>
    </section>
  );
};