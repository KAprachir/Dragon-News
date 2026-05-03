import Image from "next/image";
import Link from "next/link";
import { getNewsById } from "@/lib/data";
import { FaArrowLeft } from "react-icons/fa";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const news = await getNewsById(id);
  
  return {
    title: `${news.title} | Dragon News`,
    description: news.details.slice(0, 150) + "...",
  };
}

const NewsDetailsPage = async ({ params }) => {
  const { id } = await params;
  const news = await getNewsById(id);

  const { title, image_url, details, category_id } = news;

  return (
    <main className="container mx-auto my-12 px-4 md:px-0">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Dragon News</h2>

        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          {/* 1. Feature Image */}
          <div className="relative w-full h-100 mb-8">
            <Image
              src={image_url}
              alt={title}
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>

          {/* 2. Title */}
          <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-6">
            {title}
          </h1>

          {/* 3. Details Content */}
          <div className="text-gray-600 leading-relaxed space-y-4 mb-10 text-justify">
            {/* Split by new lines if they exist, or just render the details */}
            {details.split("\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* 4. Action Button */}
          <Link
            href={`/category/${category_id}`}
            className="inline-flex items-center gap-2 bg-[#D72050] hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200 shadow-md"
          >
            <FaArrowLeft className="text-sm" />
            All news in this category
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NewsDetailsPage;
