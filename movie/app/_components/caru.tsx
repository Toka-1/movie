"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { HeroCard } from "./hero";

const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";

export const Caru = () => {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNowPlaying = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`
        );
        const data = await res.json();
        if (data.results) {
          setMovies(data.results.slice(0, 10));
        }
      } catch (error) {
        console.error("Failed to fetch movies for carousel:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNowPlaying();
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-[1280px] mx-auto h-[360px] sm:h-[450px] md:h-[550px] bg-gray-200 dark:bg-zinc-900 animate-pulse rounded-xl" />
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 md:px-0 relative group">
      <Carousel className="w-full overflow-hidden rounded-xl" opts={{ loop: true }}>
        <CarouselContent className="-ml-0">
          {movies.map((movie) => (
            <CarouselItem key={movie.id} className="pl-0 w-full">
              <HeroCard movie={movie} />
            </CarouselItem>
          ))}
        </CarouselContent>

        
        <CarouselPrevious className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/60 text-white border-none shadow-md w-8 h-8 sm:w-10 sm:h-10" />
        <CarouselNext className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/60 text-white border-none shadow-md w-8 h-8 sm:w-10 sm:h-10" />
      </Carousel>
    </div>
  );
};