import React from "react";
import Marquee from "react-fast-marquee";
import Link from "next/link";
import { FaBolt } from "react-icons/fa";

const BreakingNews = () => {
  return (
    <div className="bg-white border border-gray-100 p-2 rounded-2xl container mx-auto mb-8 flex items-center gap-4 shadow-sm">
      {/* 1. Static Label - High Contrast */}
      <div className="bg-purple-600 text-white px-8 py-3 font-bold text-lg rounded-xl flex items-center gap-2 shadow-lg shadow-purple-200 whitespace-nowrap">
        <FaBolt className="animate-pulse" />
        Latest News
      </div>

      {/* 2. Marquee Content */}
      <Marquee
        pauseOnHover={true}
        speed={70}
        gradient={true}
        gradientColor="white"
        gradientWidth={50}
        className="text-gray-800 font-bold text-lg"
      >
        <Link href="#" className="mr-24 hover:text-purple-600 transition-colors">
          Match Highlights: Germany vs Spain — as it happened !
        </Link>
        <Link href="#" className="mr-24 hover:text-purple-600 transition-colors">
          Biden Pledges Nearly $3 Billion To Ukraine In Largest U.S. Military
          Aid Package Yet...
        </Link>
        <Link href="#" className="mr-24 hover:text-purple-600 transition-colors">
          Global markets show recovery signs as tech stocks rally in morning
          trade.
        </Link>
      </Marquee>
    </div>
  );
};

export default BreakingNews;
