"use client";

import Image from "next/image";
import Link from "next/link";
import { FaBookmark, FaShareAlt, FaStar, FaEye } from "react-icons/fa";
import { motion } from "framer-motion";

const NewsCard = ({ news }) => {
  const { title, author, image_url, details, rating, total_view } = news;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4 }}
      className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-8 shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      {/* 1. Header: Author Info */}
      <div className="flex items-center justify-between p-4 bg-gray-50/50">
        <div className="flex items-center gap-3">
          <Image
            src={author?.img}
            alt={author?.name || "Author Image"}
            className="w-10 h-10 rounded-full object-cover border border-gray-200"
            width={40}
            height={40}
          />
          <div>
            <p className="font-bold text-gray-800 text-sm">
              {author?.name}
            </p>
            <p className="text-xs text-gray-500 font-medium">
              {author?.published_date?.split(" ")[0]}
            </p>
          </div>
        </div>
        <div className="flex gap-4 text-gray-400">
          <FaBookmark className="cursor-pointer hover:text-gray-900 transition-colors" />
          <FaShareAlt className="cursor-pointer hover:text-gray-900 transition-colors" />
        </div>
      </div>

      {/* 2. Body: Title and Image */}
      <div className="p-5 space-y-4">
        <h2 className="font-bold text-xl text-gray-900 leading-tight hover:text-purple-600 transition-colors cursor-pointer">
          <Link href={`/news/${news._id}`}>{title}</Link>
        </h2>

        <div className="relative w-full h-75 group overflow-hidden rounded-lg">
          <Image
            src={image_url}
            alt="News Thumbnail"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            width={600}
            height={300}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        </div>

        {/* 3. Details / Description */}
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
          {details}
        </p>
        <Link 
          href={`/news/${news._id}`}
          className="inline-block text-orange-500 font-bold text-sm hover:text-orange-600 transition-colors"
        >
          Read More
        </Link>
      </div>

      <div className="px-5">
        <hr className="border-gray-100" />
      </div>

      {/* 4. Footer: Rating and Views */}
      <div className="p-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex text-orange-400 gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={
                  i < Math.round(rating?.number)
                    ? "fill-current"
                    : "text-gray-200"
                }
              />
            ))}
          </div>
          <span className="text-sm font-bold text-gray-700">
            {rating?.number}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-500 bg-gray-100/50 px-3 py-1 rounded-full">
          <FaEye className="text-xs" />
          <span className="text-xs font-bold">{total_view}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;

