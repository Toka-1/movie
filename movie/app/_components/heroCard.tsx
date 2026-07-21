import Image from "next/image";

export const HeroCard = () => {
  return (
    <section className="w-full relative h-[600px]">
      <Image
        src="/image/feature.png"
        alt="hero"
        fill
        className="object-cover"
      />

      <div className="w-full h-full flex z-10 relative items-center pl-6 md:pl-[140px]">
        <div>
          <p className="text-white text-lg">Now Playing:</p>
          <p className="text-white text-4xl font-bold">Wicked</p>

          <div className="flex items-center gap-2 py-2.5">
            <Image src="/image/star.png" alt="star" width={20} height={20} />
            <span className="text-white text-lg">
              8.5 <span className="text-gray-500">/10</span>
            </span>
          </div>
          <p className="text-white  text-xs w-[300px] h-[80px]">
            Elphaba, a misunderstood young woman because of her green skin, and
            Glinda, a popular girl, become friends at Shiz University in the
            Land of Oz. After an encounter with the Wonderful Wizard of Oz,
            their friendship reaches a crossroads. {""}
          </p>
          <button className=" justify-center flex items-center gap-2 py-2.5 bg-white text-black rounded-lg mt-4 w-[145px] h-[40px]">
            <Image src="/image/play.png" alt="play" width={16} height={16} />
            <span>Watch trailer</span>
          </button>
        </div>
      </div>
    </section>
  );
};
