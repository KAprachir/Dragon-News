import Link from "next/link";

const LeftSideBar = ({ categories, activeId }) => {
  return (
    <nav className="flex flex-col space-y-8">
      <div className="px-2">
        <h2 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
          <span className="w-1.5 h-6 bg-purple-600 rounded-full" />
          All Categories
        </h2>
      </div>

      <ul className="flex flex-col space-y-2">
        {categories.map((category) => {
          const isActive = activeId === category.category_id;

          return (
            <li key={category.category_id}>
              <Link
                href={`/category/${category.category_id}`}
                className={`
                  relative group flex items-center px-4 py-3.5 rounded-xl text-[15px] font-bold transition-all duration-300
                  ${
                    isActive
                      ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                      : "text-gray-500 hover:bg-white hover:text-gray-900 hover:shadow-sm border border-transparent hover:border-gray-100"
                  }
                `}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full mr-3 transition-all duration-300 ${
                    isActive ? "bg-white scale-125" : "bg-gray-300 group-hover:bg-purple-400"
                  }`}
                />
                {category.category_name}
                
                {!isActive && (
                  <span className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-purple-400">
                    →
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Mini Card or Tip */}
      <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
        <p className="text-sm font-bold text-purple-800 mb-2">Pro Tip</p>
        <p className="text-xs text-purple-600 leading-relaxed">
          Stay updated with the latest news by following our social channels.
        </p>
      </div>
    </nav>
  );
};

export default LeftSideBar;
