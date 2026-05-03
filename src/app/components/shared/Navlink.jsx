"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const Navlink = ({ href, children }) => {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`relative py-2 px-1 font-bold transition-colors duration-300 ${
        isActive ? "text-purple-600" : "text-gray-500 hover:text-gray-900"
      }`}
    >
      {children}
      
      {/* Animated Underline */}
      {isActive ? (
        <motion.div
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 rounded-full"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      ) : (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
      )}
    </Link>
  );
};

export default Navlink;
