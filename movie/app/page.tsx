"use client";

import { useEffect, useState } from "react";
import { Header } from "./_components/header";
import { Caru } from "./_components/caru"; 
import { MovieList } from "./_components/movieList";
import { Footer } from "./_components/foooter";
import { TrailerDialog } from "./_components/dialog";

const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";
const apiUrlUpcoming = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;
const apiUrlPopular = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
const apiUrlTopRated = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;

type Movie = {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average?: number;
};

export default function Home() {
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);

  const formatMovies = (movies: any[]) => {
    return (
      movies?.slice(0, 10).map((movie) => ({
        ...movie,
        vote_average: movie.vote_average
          ? Number(movie.vote_average.toFixed(1))
          : 0,
      })) || []
    );
  };

  const fetchUpcomingMovies = async () => {
    try {
      const response = await fetch(apiUrlUpcoming);
      const data = await response.json();
      setUpcomingMovies(formatMovies(data.results));
    } catch (error) {
      console.error("data", error);
    }
  };

  const fetchPopularMovies = async () => {
    try {
      const response = await fetch(apiUrlPopular);
      const data = await response.json();
      setPopularMovies(formatMovies(data.results));
    } catch (error) {
      console.error("Failed to fetch popular movies:", error);
    }
  };

  const fetchTopRatedMovies = async () => {
    try {
      const response = await fetch(apiUrlTopRated);
      const data = await response.json();
      setTopRatedMovies(formatMovies(data.results));
    } catch (error) {
      console.error("Failed to fetch top-rated movies:", error);
    }
  };

  useEffect(() => {
    fetchUpcomingMovies();
    fetchPopularMovies();
    fetchTopRatedMovies();
  }, []);

  return (
    <div className="flex flex-col w-full min-h-screen bg-white dark:bg-[#09090b]">
      <Header />

      <main className="flex flex-col w-full flex-1 gap-8 sm:gap-12 pb-12">
        {/* 1. Carousel: Дэлгэцийн баруун зүүн захад 100% БҮРЭН тулна (Зай үлдэхгүй) */}
        <Caru />

        {/* 2. Киноны жагсаалтууд: Утсан дээр px-4 (16px), компьютерт px-16 болон max-w-[1440px] авна */}
        <div className="flex flex-col gap-8 sm:gap-12 max-w-[1440px] w-full mx-auto px-4 md:px-16">
          <MovieList
            genre="Upcomming"
            seeMoreShow={true}
            url={"/upcomming"}
            movies={upcomingMovies}
          />
          <MovieList
            genre="Popular"
            seeMoreShow={true}
            url={"/popular"}
            movies={popularMovies}
          />

          <MovieList
            genre="Top Rated"
            seeMoreShow={true}
            url={"/toprated"}
            movies={topRatedMovies}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}