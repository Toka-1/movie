import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export const GenreButton = ({ genreName }: { genreName: string }) => {
  return (
    <Button className="flex gap-2 items-center rounded-full" variant="outline">
      <span>{genreName}</span>
      <ChevronRight className="w-4 h-4" />
    </Button>
  );
};