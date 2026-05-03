import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold mb-6">
              Dragon <span className="text-[#D72050]">News</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Your most trusted source for the latest news, in-depth analysis, and 
              exclusive reports from across the globe.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#D72050] transition-colors">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#D72050] transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#D72050] transition-colors">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#D72050] transition-colors">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-l-4 border-[#D72050] pl-3">Quick Links</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/career" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-l-4 border-purple-500 pl-3">Categories</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/category/01" className="hover:text-white transition-colors">Breaking News</Link></li>
              <li><Link href="/category/02" className="hover:text-white transition-colors">International</Link></li>
              <li><Link href="/category/03" className="hover:text-white transition-colors">Sports</Link></li>
              <li><Link href="/category/04" className="hover:text-white transition-colors">Entertainment</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-l-4 border-green-500 pl-3">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe to get latest updates in your inbox.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-[#D72050] transition-colors"
              />
              <button className="w-full py-3 bg-[#D72050] text-white font-bold rounded-lg hover:bg-red-700 transition-colors shadow-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Dragon News. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
