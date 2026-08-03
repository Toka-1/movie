export const Footer = () => {
  return (
    <footer className="mt-12 w-full bg-[#4338CA] text-white py-10 px-4 md:px-20">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Brand */}
        <div className="flex flex-col gap-2">
          <span className="font-bold text-lg">🎬 Movie Z</span>
          <p className="text-xs sm:text-sm text-gray-200 opacity-80">
            © 2026 Movie Z. All Rights Reserved.
          </p>
        </div>


        <div className="flex flex-col gap-2">
          <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider">
            Contact Information
          </h4>
          <div className="flex flex-col gap-1.5 text-xs sm:text-sm opacity-90">
            <div className="flex items-center gap-2">
              <span>📧</span>
              <span>support@moviez.com</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📞</span>
              <span>+976 88XX-XXXX</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider">
            Follow us
          </h4>
          <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-medium">
            <a href="#" className="hover:underline opacity-90">Facebook</a>
            <a href="#" className="hover:underline opacity-90">Instagram</a>
            <a href="#" className="hover:underline opacity-90">Twitter</a>
            <a href="#" className="hover:underline opacity-90">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
};