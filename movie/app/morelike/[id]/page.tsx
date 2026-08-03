"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation"; // next/navigation-оос дуудна
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Header } from "@/app/_components/header";
import { Footer } from "@/app/_components/foooter";

const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
}

export default function MoreLikePage() {
  const { id } = useParams();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [movieTitle, setMovieTitle] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const movieRes = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
        );
        const movieData = await movieRes.json();
        setMovieTitle(movieData.title || "");

        const similarRes = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}&language=en-US&page=1`
        );
        const similarData = await similarRes.json();
        setMovies(similarData.results || []);
      } catch (error) {
        console.error("Failed to fetch similar movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#09090b] text-gray-900 dark:text-white">
      <Header />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-8 py-8">
        <h1 className="text-xl md:text-2xl font-bold mb-6">
          More like {movieTitle ? `"${movieTitle}"` : "this"}
        </h1>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="w-full aspect-[2/3] bg-gray-200 dark:bg-zinc-800 animate-pulse rounded-xl"
              />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No similar movies found.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {movies.map((movie) => (
              <Link key={movie.id} href={`/movieurl/${movie.id}`}>
                <div className="flex flex-col gap-2 group cursor-pointer p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-900/60 transition">
                  <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden bg-gray-200 dark:bg-zinc-800">
                    <Image
                      src={
                        movie.poster_path
                          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                          : "/placeholder.jpg"
                      }
                      alt={movie.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400 border-none" />
                    <span className="text-xs font-semibold">
                      {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
                    </span>
                    <span className="text-[10px] text-gray-400">/10</span>
                  </div>

                  <h3 className="font-medium text-xs sm:text-sm line-clamp-1 group-hover:text-blue-500 transition">
                    {movie.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}