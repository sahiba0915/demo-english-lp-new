"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const TopNav = () => {


  return (
    <header className="w-full fixed bg-white shadow-sm py-2 z-100">
      <nav className="container mx-auto flex items-center justify-between px-6 lg:px-20">
        {/* Logo Section */}
        <div className="flex flex-row items-center gap-x-4">
        {/* <Link href="/"> */}
          <div className="flex items-center text-center cursor-pointer">
            <Image
              src="/static/logoNew.webp" 
              alt="clapingo logo"
              width={30}
              height={30}
              loading="lazy"
            />
            <span className="text-teal-400 font-semibold text-2xl">Clapingo</span>
          </div>
        {/* </Link> */}
    </div>
      </nav>
    </header>
  );
};

export default TopNav;