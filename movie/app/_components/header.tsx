import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
export const Header = () => {
  return (
    <header className="flex justify-between items-center  w-full px-20 py-3 border-b border-gray-100">
      <div className="flex items-center">
        <Link href={"/"}>
          {" "}
          <Image
            src="/image/logo.png"
            alt="logo"
            width={100}
            height={100}
            className="py-2"
          />
        </Link>
      </div>

      <div className="flex items-center gap-3 h-9">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button
              variant="outline"
              className="flex items-center gap-1 h-9 rounded-lg border-gray-300"
            >
              <span>
                <ChevronDown className="w-4 h-4" />
              </span>
              Genre
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[557px] h-[333px] p-5 bg-white"
            align="start"
          >
            <div className="flex flex-col gap-2">
              <p className="text-2xl font-bold ">Genres</p>
              <p>See lists of movies by genre</p>
            </div>
            <DropdownMenuSeparator />

            <div className=" flex gap-3 flex-wrap">
              <button className="flex gap-2 items-center">
                <span>action</span>
                <ChevronRight />
              </button>
            </div>

            <DropdownMenuSeparator />

            <DropdownMenuSeparator />
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 h-9 w-[300px]">
          <Image src="/image/search.png" alt="search" width={16} height={16} />
          <input
            type="text"
            placeholder="Search..."
            className="border-none outline-none text-sm w-full bg-transparent"
          />
        </div>
      </div>

      <div className="flex items-center justify-center p-2.5 rounded-lg border border-gray-300 cursor-pointer hover:bg-gray-50">
        <Image src="/image/Modes.png" alt="search" width={20} height={20} />
      </div>
    </header>
  );
};
