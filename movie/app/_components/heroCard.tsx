"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { TrailerDialog } from "./dialog";

export interface Movie {
  id: number;
  title: string;
  overview: string;
  backdrop_path: string;
  vote_average: number;
}

export const HeroCard = ({ movie }: { movie: Movie }) => {
  if (!movie) return null;

  return (
    <section className="w-full relative h-[360px] sm:h-[450px] md:h-[550px] rounded-xl overflow-hidden group">
  
      <Image
        src={
          movie.backdrop_path
            ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
            : "/placeholder.jpg"
        }
        alt={movie.title || "Movie Banner"}
        fill
        priority
        className="object-cover object-center"
      />

    
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/30 md:to-transparent z-10" />

      
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 sm:p-8 md:p-12 text-white max-w-[550px]">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          
          <span className="text-[10px] sm:text-xs font-medium text-gray-300">
            Now Playing:
          </span>

          <div className="flex items-center justify-between gap-3">
            <h1 className="text-lg sm:text-2xl md:text-3xl font-bold leading-tight line-clamp-1">
              {movie.title}
            </h1>

            <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md border border-white/10 flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400 border-none" />
              <span className="text-xs sm:text-sm font-bold text-white">
                {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
              </span>
              <span className="text-[10px] sm:text-xs text-gray-400">/10</span>
            </div>
          </div>

          <p className="text-[11px] sm:text-xs md:text-sm text-gray-200 line-clamp-2 sm:line-clamp-3 leading-relaxed">
            {movie.overview}
          </p>

          <div className="pt-1 sm:pt-2">
            <TrailerDialog movieId={movie.id} />
          </div>

        </div>
      </div>
    </section>
  );
};