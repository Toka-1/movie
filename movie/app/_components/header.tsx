"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Moon,
  Sun,
  ChevronDown,
  Star,
  ArrowRight,
  Search,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Gente } from "./gente";

const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";

interface SearchMovie {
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

export const Header = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState<SearchMovie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);

    const fetchGenres = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en`,
        );
        const data = await res.json();
        if (data.genres) {
          setGenres(data.genres);
        }
      } catch (error) {
        console.error("Genre fetch error:", error);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    if (!searchValue.trim()) {
      setSearchResults([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            searchValue,
          )}&page=1`,
        );
        const data = await res.json();
        if (data.results) {
          setSearchResults(data.results.slice(0, 5));
          setIsOpen(true);
        }
      } catch (error) {
        console.error("Search fetch error:", error);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchValue]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchValue.trim()) return;

    setIsOpen(false);
    setIsMobileSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(searchValue.trim())}`);
  };

  const SearchDropdownResults = () => {
    if (!isOpen) return null;

    return (
      <div className="absolute top-12 left-0 w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-2xl p-2 z-[100] flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
        {searchResults.length > 0 ? (
          <>
            {searchResults.map((movie) => (
              <Link
                key={movie.id}
                href={`/movieurl/${movie.id}`}
                onClick={() => {
                  setIsOpen(false);
                  setIsMobileSearchOpen(false);
                }}
                className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-10 h-14 rounded overflow-hidden bg-gray-200 dark:bg-zinc-800 flex-shrink-0">
                    <Image
                      src={
                        movie.poster_path
                          ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                          : "/placeholder.jpg"
                      }
                      alt={movie.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                      {movie.title}
                    </h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {movie.vote_average
                          ? movie.vote_average.toFixed(1)
                          : "0.0"}
                      </span>
                      <span className="text-xs text-gray-400">/10</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white flex-shrink-0">
                  See more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
            <button
              type="button"
              onClick={handleSearchSubmit}
              className="text-center py-2 text-xs font-medium text-blue-500 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg mt-1 border-t border-gray-100 dark:border-zinc-800"
            >
              See all results for &quot;{searchValue}&quot;
            </button>
          </>
        ) : (
          <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
            No results found for &quot;{searchValue}&quot;
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="w-full border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#09090b] sticky top-0 z-50">
      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between px-4 md:px-16 py-3 relative">
        <div className="flex items-center gap-2 md:w-[180px]">
          <Link href="/">
            <Image
              src="/image/logo.png"
              alt="logo"
              width={92}
              height={20}
              priority
              unoptimized
              className="dark:invert"
            />
          </Link>

          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-1 h-9 px-2 rounded-md border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white text-xs font-medium"
                >
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                  Genre
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-[90vw] p-4 bg-white dark:bg-zinc-900 shadow-2xl border border-gray-200 dark:border-zinc-800 rounded-xl"
                align="start"
              >
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Genres
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    See lists of movies by genre
                  </p>
                </div>
                <DropdownMenuSeparator className="my-2 bg-gray-200 dark:bg-zinc-800" />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {genres.map((g) => (
                    <Gente genreName={g.name} genreId={g.id} key={g.id} />
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center gap-3 flex-1 max-w-[500px]">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex items-center gap-1.5 h-9 px-3 rounded-md border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white text-sm font-medium flex-shrink-0"
              >
                <ChevronDown className="w-4 h-4 text-gray-500" />
                Genre
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-[500px] p-5 bg-white dark:bg-zinc-900 shadow-2xl border border-gray-200 dark:border-zinc-800 rounded-xl"
              align="start"
            >
              <div className="flex flex-col gap-0.5">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
                  Genres
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs">
                  See lists of movies by genre
                </p>
              </div>

              <DropdownMenuSeparator className="my-3 bg-gray-200 dark:bg-zinc-800" />

              <div className="flex flex-wrap gap-2 pt-1">
                {genres.map((g) => (
                  <Gente genreName={g.name} genreId={g.id} key={g.id} />
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="relative w-full" ref={dropdownRef}>
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-md px-3 h-9 w-full"
            >
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search..."
                value={searchValue}
                onFocus={() => searchValue && setIsOpen(true)}
                onChange={(e) => setSearchValue(e.target.value)}
                className="border-none outline-none text-sm w-full bg-transparent placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-white"
              />
              <button type="submit" className="hidden" />
            </form>

            <SearchDropdownResults />
          </div>
        </div>

        {/* RIGHT ICONS */}
        <div className="flex items-center justify-end gap-2 md:w-[180px]">
          {/* Mobile хайлтын товч */}
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen(true)}
            className="flex md:hidden items-center justify-center w-9 h-9 rounded-md border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
          >
            <Search className="w-4 h-4 text-gray-700 dark:text-gray-200" />
          </button>

          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="flex items-center justify-center w-9 h-9 rounded-md border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {mounted && (
              <>
                <Sun className="w-4 h-4 hidden dark:block text-white" />
                <Moon className="w-4 h-4 block dark:hidden text-black" />
              </>
            )}
          </button>
        </div>

        {isMobileSearchOpen && (
          <div className="md:hidden absolute inset-0 bg-white dark:bg-[#09090b] px-4 flex items-center gap-2 z-[100] h-full">
            <div className="relative flex-1" ref={dropdownRef}>
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2 border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 rounded-md px-3 h-10 w-full"
              >
                <Search className="w-4 h-4 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchValue}
                  autoFocus
                  onFocus={() => searchValue && setIsOpen(true)}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="border-none outline-none text-sm w-full bg-transparent placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-white"
                />
              </form>

              <SearchDropdownResults />
            </div>

            <button
              type="button"
              onClick={() => {
                setIsMobileSearchOpen(false);
                setSearchValue("");
                setIsOpen(false);
              }}
              className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
