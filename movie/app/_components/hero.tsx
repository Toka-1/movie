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
    <section className="w-full relative flex flex-col md:block overflow-hidden bg-white dark:bg-[#09090b]">
  
      <div className="relative w-full h-[240px] sm:h-[350px] md:h-[400px] lg:h-[450px] flex-shrink-0">
        <Image
          src={
            movie.backdrop_path
              ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
              : "/placeholder.jpg"
          }
          alt={movie.title || "Movie Banner"}
          fill
          priority
          className="object-cover object-top"
        />

      
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
      </div>

 
      <div className="w-full md:absolute md:inset-0 flex z-20 items-center p-4 sm:p-6 md:pl-12 lg:pl-16 bg-white dark:bg-[#09090b] md:!bg-transparent">
        <div className="max-w-[400px] lg:max-w-[450px] w-full flex flex-col gap-2">
          
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-gray-500 dark:text-gray-400 md:!text-white/80 text-xs font-normal">
                Now Playing:
              </span>
              <h1 className="text-gray-900 dark:text-white md:!text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold line-clamp-1 leading-tight">
                {movie.title}
              </h1>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0 pt-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 border-none" />
              <span className="text-gray-900 dark:text-white md:!text-white text-sm font-bold">
                {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
                <span className="text-gray-400 md:!text-white/60 text-xs font-normal">/10</span>
              </span>
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-300 md:!text-white/90 text-xs md:text-sm line-clamp-3 leading-relaxed mb-2">
            {movie.overview}
          </p>

          <div>
            <TrailerDialog movieId={movie.id} />
          </div>

        </div>
      </div>
    </section>
  );
};