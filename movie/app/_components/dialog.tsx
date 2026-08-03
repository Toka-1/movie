  "use client";

  import { useEffect, useState } from "react";
  import { useParams } from "next/navigation";
  import { Play } from "lucide-react";
  import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

  const API_KEY = "80654b146fe74a56d699ccf0f7ef20b4";

  interface TrailerDialogProps {
    movieId?: number | string;
    videoKey?: string | null;
  }

  export const TrailerDialog = ({ movieId, videoKey }: TrailerDialogProps) => {
    const params = useParams();
    const [open, setOpen] = useState(false);
    const [key, setKey] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);


    const activeMovieId = movieId || params?.id;

    useEffect(() => {

      if (videoKey) {
        setKey(videoKey);
        return;
      }

      const fetchMovieVideos = async () => {
        if (!activeMovieId) return;
        setLoading(true);
        try {
          const apiUrl = `https://api.themoviedb.org/3/movie/${activeMovieId}/videos?language=en-US&api_key=${API_KEY}`;
          const response = await fetch(apiUrl);
          const data = await response.json();

          const trailer = data.results?.find(
            (video: any) => video.type === "Trailer" && video.site === "YouTube"
          );
          setKey(trailer?.key || data.results?.[0]?.key || null);
        } catch (error) {
          console.error("Failed to fetch trailer:", error);
          setKey(null);
        } finally {
          setLoading(false);
        }
      };

      if (open || activeMovieId) {
        fetchMovieVideos();
      }
    }, [activeMovieId, videoKey, open]);

    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-all cursor-pointer">
            <Play className="w-4 h-4 fill-black" />
            <span>Watch trailer</span>
          </button>
        </DialogTrigger>

        <DialogContent className="max-w-[997px] w-full p-0 bg-black border-none overflow-hidden aspect-video">
          {loading ? (
            <div className="w-full h-full flex items-center justify-center text-white">
              Трейлер ачаалж байна...
            </div>
          ) : key ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${key}?autoplay=1`}
              title="Movie Trailer"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white">
              Трейлер олдсонгүй.
            </div>
          )}
        </DialogContent>
      </Dialog>
    );
  };