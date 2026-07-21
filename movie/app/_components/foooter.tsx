import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="mt-15 w-full max-w-[1440px] h-[280px] bg-[#4338CA] text-white py-[40px] px-[20px] md:px-[80px] flex justify-center items-center mx-auto ">
      {/* Энд байсан gap болон w-full-ийн наалдсан алдааг засав */}
      <div className="w-full max-w-[1280px] flex flex-col md:flex-row justify-between items-start gap-[40px]">
        <div className="flex flex-col gap-[12px]">
          <div className="flex items-center gap-[8px]">
            <span className="font-bold text-[18px]">🎬 Movie Z</span>
          </div>
          <p className="text-[14px] text-gray-300 opacity-80">
            © 2026 Movie Z. All Rights Reserved.
          </p>
        </div>

        <div className="flex flex-col gap-[12px]">
          <h4 className="text-[14px] font-semibold text-gray-300 uppercase tracking-wider">
            Contact Information
          </h4>
          <div className="flex flex-col gap-[8px] text-[14px]">
            <div className="flex items-center gap-[8px]">
              <span>📧</span>
              <span className="opacity-90">support@moviez.com</span>
            </div>
            <div className="flex items-center gap-[8px]">
              <span>📞</span>
              <span className="opacity-90">+976 88XX-XXXX</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[12px]">
          <h4 className="text-[14px] font-semibold text-gray-300 uppercase tracking-wider">
            Follow us
          </h4>
          <div className="flex gap-[16px] text-[14px] font-medium">
            <a href="#" className="hover:underline transition-all opacity-90">
              Facebook
            </a>
            <a href="#" className="hover:underline transition-all opacity-90">
              Instagram
            </a>
            <a href="#" className="hover:underline transition-all opacity-90">
              Twitter
            </a>
            <a href="#" className="hover:underline transition-all opacity-90">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};