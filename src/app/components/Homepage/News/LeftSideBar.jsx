import Link from "next/link";

const LeftSideBar = ({ categories, activeId }) => {
  return (
    <nav className="flex flex-col space-y-6">
      <div className="px-2">
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">
          All Categories
        </h2>
        <div className="h-1 w-12 bg-purple-500 mt-2 rounded-full" />
      </div>

      <ul className="flex flex-col space-y-1">
        {categories.map((category) => {
          const isActive = activeId === category.category_id;

          return (
            <li key={category.category_id}>
              <Link
                href={`/category/${category.category_id}`}
                className={`
                  flex items-center px-4 py-3 rounded-lg text-[15px] font-semibold transition-all duration-200
                  ${
                    isActive
                      ? "bg-purple-100 text-purple-700 shadow-sm"
                      : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                  }
                `}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full mr-3 transition-transform ${isActive ? "bg-purple-600 scale-100" : "bg-transparent scale-0"}`}
                />
                {category.category_name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default LeftSideBar;
