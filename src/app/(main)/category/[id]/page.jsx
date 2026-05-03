import LeftSideBar from "@/app/components/Homepage/News/LeftSideBar";
import RightSideBar from "@/app/components/Homepage/News/RightSideBar";
import NewsCard from "@/app/components/NewsCard";
import { getCategories, getNewsByCategoryId } from "@/lib/data";

const NewsCategoryById = async ({ params }) => {
  const { id } = await params;

  const categories = await getCategories();
  const news = await getNewsByCategoryId(id);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 lg:px-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Sidebar - Spans 3 columns */}
          <div className="hidden md:block md:col-span-3">
            <div className="sticky top-20">
              <LeftSideBar categories={categories} activeId={id} />
            </div>
          </div>

          {/* Main Feed - Spans 6 columns */}
          <div className="col-span-12 md:col-span-6 bg-white rounded-lg shadow-sm border border-gray-200">
            {news.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {news.map((n) => (
                  <div
                    key={n._id}
                    className="p-5 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <NewsCard news={n} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="text-gray-400 font-medium">
                  No news found for this category.
                </p>
              </div>
            )}
          </div>

          {/* Right Sidebar - Spans 3 columns */}
          <div className="hidden md:block md:col-span-3">
            <div className="sticky top-20">
              <RightSideBar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCategoryById;
