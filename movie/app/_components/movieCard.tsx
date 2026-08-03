import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export const MovieCard = ({
  movieName,
  image,
  rating,
  id,
}: {
  movieName: string;
  image: string;
  rating: number;
  id: string;
}) => {
  return (
    <Link
      href={`/movieurl/${id}`}
      className="flex flex-col w-full rounded-xl overflow-hidden bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 group hover:shadow-md transition-all duration-200"
    >
      
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
        <Image
          src={image ? `https://image.tmdb.org/t/p/w500${image}` : "/placeholder.jpg"}
          alt={movieName || "movie poster"}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>


      <div className="flex flex-col p-2 sm:p-2.5 gap-1">
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400 flex-shrink-0" />
          <span className="text-black dark:text-white text-xs font-bold">
            {rating ? rating.toFixed(1) : "0.0"}
          </span>
          <span className="text-gray-400 text-[10px]">/10</span>
        </div>

        <h3 className="text-xs font-medium text-gray-900 dark:text-gray-100 truncate">
          {movieName}
        </h3>
      </div>
    </Link>
  );
};