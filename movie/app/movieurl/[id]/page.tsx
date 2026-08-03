"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Star, ChevronRight } from "lucide-react";
import { Header } from "@/app/_components/header";
import { Footer } from "@/app/_components/foooter";
import { MovieList } from "@/app/_components/movieList";
import { TrailerDialog } from "@/app/_components/dialog";

const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";

export default function MovieDetail() {
  const { id } = useParams();

  const [movieDetails, setMovieDetails] = useState<any>(null);
  const [similarMovies, setSimilarMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const detailRes = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?language=en-US&api_key=${API_KEY}`
        );
        const detailData = await detailRes.json();
        setMovieDetails(detailData);

        const similarRes = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&api_key=${API_KEY}&page=1`
        );
        const similarData = await similarRes.json();
        setSimilarMovies(similarData.results || []);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#09090b] text-gray-900 dark:text-white flex items-center justify-center">
        Ачаалж байна...
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#09090B] dark:bg-[#09090b] dark:text-white">
      <Header />

      <main className="flex-1 w-full max-w-[1080px] mx-auto px-4 md:px-8 py-6">
        
        {/* 1. TITLE & RATING HEADER */}
        <div className="flex items-start justify-between gap-4 mb-4 md:mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {movieDetails?.title}
            </h1>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">
              {movieDetails?.release_date} • {movieDetails?.runtime}m
            </p>
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400" />
            <div className="flex flex-col items-end">
              <span className="text-sm md:text-base font-bold">
                {movieDetails?.vote_average ? movieDetails.vote_average.toFixed(1) : "0.0"}
                <span className="text-xs text-gray-400 font-normal">/10</span>
              </span>
              <span className="text-[10px] text-gray-400">
                {movieDetails?.vote_count ? `${(movieDetails.vote_count / 1000).toFixed(1)}k` : "0"}
              </span>
            </div>
          </div>
        </div>

        {/* 2. DESKTOP LAYOUT (Large screens) */}
        <div className="hidden md:flex flex-col gap-6 mb-10">
          <div className="flex flex-row gap-6 items-start w-full">
            <div className="relative w-[290px] h-[428px] min-w-[290px] rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
              <Image
                src={
                  movieDetails?.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`
                    : "/placeholder.jpg"
                }
                alt={movieDetails?.title || "Poster"}
                fill
                className="object-cover"
              />
            </div>

            <div className="relative flex-1 h-[428px] rounded-xl overflow-hidden bg-black">
              <Image
                src={
                  movieDetails?.backdrop_path
                    ? `https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}`
                    : "/placeholder.jpg"
                }
                alt={movieDetails?.title || "Backdrop"}
                fill
                priority
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-end justify-start p-6 bg-gradient-to-t from-black/60 to-transparent">
                <TrailerDialog movieId={id as string} />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full">
            <div className="flex flex-wrap gap-2">
              {movieDetails?.genres?.map((genre: any) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 border border-gray-200 dark:border-zinc-800 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-zinc-900"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl">
              {movieDetails?.overview}
            </p>
          </div>
        </div>

        {/* 3. MOBILE LAYOUT (Яг Figma мобайл загвараар) */}
        <div className="flex md:hidden flex-col gap-4 mb-8">
          
          {/* A. Trailer (Дээд талд) */}
          <div className="relative w-full h-[210px] rounded-xl overflow-hidden bg-black">
            <Image
              src={
                movieDetails?.backdrop_path
                  ? `https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}`
                  : "/placeholder.jpg"
              }
              alt={movieDetails?.title || "Backdrop"}
              fill
              priority
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/20">
              <TrailerDialog movieId={id as string} />
            </div>
          </div>

          {/* B. Genres (Трейлерийн доор) */}
          <div className="flex flex-wrap gap-1.5 my-1">
            {movieDetails?.genres?.map((genre: any) => (
              <span
                key={genre.id}
                className="px-2.5 py-0.5 border border-gray-200 dark:border-zinc-800 rounded-full text-[11px] font-semibold text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-zinc-900"
              >
                {genre.name}
              </span>
            ))}
          </div>

          {/* C. Poster & Overview (Зэрэгцсэн) */}
          <div className="flex flex-row gap-3 items-start">
            {/* Зүүн талын Постер */}
            <div className="relative w-[100px] h-[148px] rounded-lg overflow-hidden flex-shrink-0 shadow-md">
              <Image
                src={
                  movieDetails?.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`
                    : "/placeholder.jpg"
                }
                alt={movieDetails?.title || "Poster"}
                fill
                className="object-cover"
              />
            </div>

            {/* Баруун талын Тайлбар текст */}
            <div className="flex-1">
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-6">
                {movieDetails?.overview}
              </p>
            </div>
          </div>

        </div>

        {/* 4. MORE LIKE THIS SECTION */}
        <section className="mt-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base md:text-xl font-bold text-gray-900 dark:text-white">
              More like this
            </h2>
            <Link
              href={`/morelike/${id}`}
              className="flex items-center gap-1 text-xs font-medium text-gray-600 dark:text-gray-400 hover:underline"
            >
              See more <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <MovieList
            seeMoreShow={false}
            genre=""
            limit={5}
            movies={similarMovies}
          />
        </section>

      </main>

      <Footer />
    </div>
  );
}