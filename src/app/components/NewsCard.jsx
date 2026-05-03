import Image from "next/image";
import { FaBookmark, FaShareAlt, FaStar, FaEye } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const { title, author, image_url, details, rating, total_view } = news;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-8">
      {/* 1. Header: Author Info */}
      <div className="flex items-center justify-between p-4 bg-gray-50">
        <div className="flex items-center gap-3">
          <Image
            src={author?.img}
            alt={author?.name || "Author Image"}
            className="w-10 h-10 rounded-full object-cover"
            width={40}
            height={40}
          />
          <div>
            <p className="font-semibold text-gray-800 text-sm">
              {author?.name}
            </p>
            <p className="text-xs text-gray-500">
              {author?.published_date?.split(" ")[0]}
            </p>
          </div>
        </div>
        <div className="flex gap-3 text-gray-500">
          <FaBookmark className="cursor-pointer hover:text-gray-800" />
          <FaShareAlt className="cursor-pointer hover:text-gray-800" />
        </div>
      </div>

      {/* 2. Body: Title and Image */}
      <div className="p-4 space-y-4">
        <h2 className="font-bold text-xl text-gray-900 leading-tight">
          {title}
        </h2>

        <div className="relative w-full h-75">
          <Image
            src={image_url}
            alt="News Thumbnail"
            className="w-full h-full object-cover rounded-md"
            width={600}
            height={300}
          />
        </div>

        {/* 3. Details / Description */}
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
          {details}
        </p>
        <button className="text-orange-500 font-semibold text-sm hover:underline">
          Read More
        </button>
      </div>

      <hr className="mx-4 border-gray-100" />

      {/* 4. Footer: Rating and Views */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex text-orange-400 gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={
                  i < Math.round(rating?.number)
                    ? "fill-current"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
          <span className="text-sm font-medium text-gray-600">
            {rating?.number}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <FaEye />
          <span className="text-sm font-medium">{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
