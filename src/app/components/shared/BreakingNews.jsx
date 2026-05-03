import React from "react";
import Marquee from "react-fast-marquee";
import Link from "next/link";

const BreakingNews = () => {
  return (
    <div className="bg-gray-100 p-3 rounded-md container mx-auto my-6 flex items-center gap-4">
      {/* 1. Static Label - High Contrast */}
      <div className="bg-[#D72050] text-white px-6 py-2 font-semibold text-lg whitespace-nowrap shadow-sm">
        Latest News
      </div>

      {/* 2. Marquee Content */}
      <Marquee
        pauseOnHover={true}
        speed={70}
        className="text-gray-800 font-bold text-lg cursor-pointer"
      >
        <Link href="#" className="mr-12 hover:text-[#D72050] transition-colors">
          Match Highlights: Germany vs Spain — as it happened !
        </Link>
        <Link href="#" className="mr-12 hover:text-[#D72050] transition-colors">
          Biden Pledges Nearly $3 Billion To Ukraine In Largest U.S. Military
          Aid Package Yet...
        </Link>
        <Link href="#" className="mr-12 hover:text-[#D72050] transition-colors">
          Global markets show recovery signs as tech stocks rally in morning
          trade.
        </Link>
      </Marquee>
    </div>
  );
};

export default BreakingNews;
