"use client";

import Link from "next/link";
import userAvater from "@/assets/user.png";
import Image from "next/image";
import Navlink from "./Navlink";
import { motion } from "framer-motion";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 mb-8">
      <div className="flex justify-between items-center container mx-auto px-4 lg:px-0">
        {/* Left Side: Empty or Logo shortcut */}
        <div className="hidden md:block w-32">
          {/* Could put a small logo here for when user scrolls */}
        </div>

        {/* Center: Navigation Links */}
        <nav>
          <ul className="flex items-center gap-8 text-gray-700">
            <li className="group">
              <Navlink href="/">Home</Navlink>
            </li>
            <li className="group">
              <Navlink href="/about">About</Navlink>
            </li>
            <li className="group">
              <Navlink href="/career">Career</Navlink>
            </li>
          </ul>
        </nav>

        {/* Right Side: User Profile & Login */}
        <div className="flex items-center gap-4 w-32 justify-end">
          <div className="relative group cursor-pointer">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-purple-500 transition-colors">
              <Image 
                src={userAvater} 
                alt="User Avatar" 
                width={40} 
                height={40} 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Optional dropdown indicator */}
          </div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              href="/login" 
              className="bg-gray-800 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-gray-700 transition-all shadow-md hover:shadow-gray-200"
            >
              Login
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
