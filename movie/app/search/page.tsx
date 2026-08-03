"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Header } from "@/app/_components/header";
import { Footer } from "@/app/_components/foooter";
import { Gente } from "@/app/_components/gente";

const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
}

interface Genre {
  id: number;
  name: string;
}

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const genreId = searchParams.get("genreId") || "";

  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenreName, setSelectedGenreName] = useState("");
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  // 1. Жанруудыг API-аас татах
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en`
        );
        const data = await res.json();
        if (data.genres) {
          setGenres(data.genres);
        }
      } catch (error) {
        console.error("Fetch genres error:", error);
      }
    };
    fetchGenres();
  }, []);


  useEffect(() => {
    if (genreId && genres.length > 0) {
      const found = genres.find((g) => String(g.id) === genreId);
      if (found) setSelectedGenreName(found.name);
    } else {
      setSelectedGenreName("");
    }
  }, [genreId, genres]);


  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        let url = "";

        if (genreId) {
          url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=${genreId}&page=1`;
        } else if (query) {
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            query
          )}&page=1`;
        } else {
          url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
        }

        const res = await fetch(url);
        const data = await res.json();
        setMovies(data.results || []);
        setTotalResults(data.total_results || 0);
      } catch (error) {
        console.error("Fetch movies error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query, genreId]);

  return (
    <div className="max-w-[1280px] w-full mx-auto px-4 md:px-8 py-8 flex-1 flex flex-col md:flex-row gap-8 lg:gap-12">
      <div className="flex-1">
        <h1 className="text-xl sm:text-2xl font-bold mb-1 text-gray-900 dark:text-white">
          {genreId
            ? `${selectedGenreName || "Genre"} movies`
            : query
            ? "Search results"
            : "Popular Movies"}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          {totalResults} results {query && `for "${query}"`}
        </p>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-full aspect-[2/3] bg-gray-200 dark:bg-zinc-800 animate-pulse rounded-xl"
              />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div className="py-12 text-center text-gray-500 dark:text-gray-400">
            No movies found.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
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
                    <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
                      {movie.vote_average
                        ? movie.vote_average.toFixed(1)
                        : "0.0"}
                    </span>
                    <span className="text-[10px] sm:text-xs text-gray-400">
                      /10
                    </span>
                  </div>

                  <h3 className="font-medium text-xs sm:text-sm line-clamp-1 text-gray-900 dark:text-white group-hover:text-blue-500 transition">
                    {movie.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="w-full md:w-[280px] lg:w-[320px] border-t md:border-t-0 md:border-l border-gray-200 dark:border-zinc-800 pt-6 md:pt-0 md:pl-8 flex-shrink-0 flex flex-col gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold mb-1 text-gray-900 dark:text-white">
            Search filter
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            See lists of movies by genre
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {genres.map((g) => (
            <Gente
              key={g.id}
              genreName={g.name}
              genreId={g.id}
              isSelected={String(g.id) === genreId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


export default function SearchPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#09090b]">
      <Header />
      <Suspense
        fallback={
          <div className="p-16 text-center text-gray-400">
            Loading search results...
          </div>
        }
      >
        <SearchResults />
      </Suspense>
      <Footer />
    </div>
  );
}