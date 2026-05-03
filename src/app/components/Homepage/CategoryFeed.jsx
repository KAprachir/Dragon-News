"use client";

import { motion } from "framer-motion";
import NewsCard from "@/app/components/NewsCard";
import LeftSideBar from "@/app/components/Homepage/News/LeftSideBar";
import RightSideBar from "@/app/components/Homepage/News/RightSideBar";

const CategoryFeed = ({ news, categories, id }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="bg-[#F3F3F3] min-h-screen py-10 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-purple-50/50 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 lg:px-0 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Sidebar - Spans 3 columns */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block md:col-span-3"
          >
            <div className="sticky top-24">
              <LeftSideBar categories={categories} activeId={id} />
            </div>
          </motion.div>

          {/* Main Feed - Spans 6 columns */}
          <div className="col-span-12 md:col-span-6">
            <div className="mb-6 flex items-center justify-between px-1">
              <h2 className="text-xl font-bold text-gray-800">
                Dragon News Home
              </h2>
              <span className="text-sm font-bold text-purple-600 bg-white px-4 py-1.5 rounded-full border border-purple-100 shadow-sm">
                {news.length} News Available
              </span>
            </div>

            {news.length > 0 ? (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {news.map((n) => (
                  <NewsCard key={n._id} news={n} />
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-32 text-center bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm"
              >
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">📰</span>
                </div>
                <p className="text-gray-900 font-bold text-xl">
                  No news found
                </p>
                <p className="text-gray-500 text-sm mt-2 font-medium">
                  Try switching to another category from the left sidebar.
                </p>
              </motion.div>
            )}
          </div>

          {/* Right Sidebar - Spans 3 columns */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block md:col-span-3"
          >
            <div className="sticky top-24">
              <RightSideBar />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CategoryFeed;
