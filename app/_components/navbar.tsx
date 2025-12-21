"use client";

import { appleImg, bagImg, searchImg } from "@/utils";
import { navLists } from "@/constants";
import Image from "next/image";

export const NavBar = () => {
  return (
    <header className="w-full h-15 sm:px-10 px-5 flex items-center">
      <nav className="w-full screen-max-width flex items-center">
        <Image src={appleImg} alt="Apple" width={18} height={18} />
        <div className="flex flex-1 justify-center max-sm:hidden">
          {navLists.map((el) => {
            return (
              <div
                key={el}
                className="text-gray hover:text-white px-5 text-sm cursor-pointer
                transition-all"
              >
                {el}
              </div>
            );
          })}
        </div>
        <div className="flex gap-7 max-sm:justify-end  max-sm:flex-1">
          <Image src={searchImg} alt="Search" width={18} height={18} />
          <Image src={bagImg} alt="Bag" width={18} height={18} />
        </div>
      </nav>
    </header>
  );
};
