import Image from "next/image";
import Link from "next/link";

export const MovieCard = ({
  movieName,
  image,
  rating,
}: {
  movieName: string;
  image: string;
  rating: number;
}) => {
  return (
    <div className="flex flex-col gap-2 w-[230px]">
      <Link href="/movieurl
    ">
        <Image
          src={image}
          alt="kino"
          width={200}
          height={200}
          className="w-full h-[340px] object-cover"
        />
      </Link>

      <div className="flex flex-col p-2 h-[95px] bg-gray-100 overflow-hidden">
        <div className="flex items-center gap-2 py-2.5 h-full">
          <Image src="/image/star.png" alt="star" width={20} height={20} />
          <span className="text-black text-lg">{rating}</span>
          <span className="text-[#71717A]">/10</span>
        </div>
        <div className="text-lg">{movieName}</div>
      </div>
    </div>
  );
};
