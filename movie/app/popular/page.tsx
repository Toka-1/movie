"use client";

import { useEffect, useState } from "react";
import { Header } from "../_components/header";
import { MovieList } from "../_components/movieList";
import { Footer } from "../_components/foooter";
import { PaginationMovie } from "../_components/paginationMovie";

const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";

type Movie = {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average?: number;
};

export default function PopularPage() {
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const fetchPopularMovies = async (page: number) => {
    try {

      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`
      );
      const data = await response.json();
      setPopularMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    } catch (error) {
      console.error("Failed to fetch popular movies:", error);
    }
  };


  useEffect(() => {
    fetchPopularMovies(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" }); // Хуудас солигдоход дээшээ гүйлгэх
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-white dark:bg-zinc-950">
      <Header />
      <main className="flex flex-col w-full max-w-[1440px] mx-auto gap-6 flex-1 py-8 px-4 md:px-16">
        <MovieList
          genre="Popular"
          seeMoreShow={false}
          limit={20}
          movies={popularMovies}
        />
   
        <PaginationMovie
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
      <Footer />
    </div>
  );
} 