import React from "react";
import {
  FaGithub,
  FaGoogle,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

const RightSideBar = () => {
  return (
    <div className="space-y-8">
      {/* 1. Login Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="font-bold text-xl text-gray-800 mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-purple-600 rounded-full" />
          Login With
        </h2>
        <div className="flex flex-col gap-4">
          <button className="group flex items-center justify-center gap-3 w-full py-3 border-2 border-blue-500 text-blue-500 font-bold rounded-xl hover:bg-blue-500 hover:text-white transition-all duration-300">
            <FaGoogle className="text-xl group-hover:scale-110 transition-transform" />
            <span>Login with Google</span>
          </button>

          <button className="group flex items-center justify-center gap-3 w-full py-3 border-2 border-gray-800 text-gray-800 font-bold rounded-xl hover:bg-gray-800 hover:text-white transition-all duration-300">
            <FaGithub className="text-xl group-hover:scale-110 transition-transform" />
            <span>Login with Github</span>
          </button>
        </div>
      </section>

      {/* 2. Social Media Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="font-bold text-xl text-gray-800 mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-pink-500 rounded-full" />
          Find Us On
        </h2>
        <div className="flex flex-col rounded-xl overflow-hidden border border-gray-100">
          <a
            href="#"
            className="group flex items-center gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 transition-all"
          >
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <FaFacebook className="text-lg" />
            </div>
            <span className="font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Facebook</span>
          </a>
          <a
            href="#"
            className="group flex items-center gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 transition-all"
          >
            <div className="p-2.5 bg-sky-50 text-sky-400 rounded-lg group-hover:bg-sky-400 group-hover:text-white transition-colors">
              <FaTwitter className="text-lg" />
            </div>
            <span className="font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Twitter</span>
          </a>
          <a
            href="#"
            className="group flex items-center gap-4 p-4 hover:bg-gray-50 transition-all"
          >
            <div className="p-2.5 bg-pink-50 text-pink-500 rounded-lg group-hover:bg-pink-500 group-hover:text-white transition-colors">
              <FaInstagram className="text-lg" />
            </div>
            <span className="font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Instagram</span>
          </a>
        </div>
      </section>

      {/* 3. Promotional/Q-Zone */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200">
        <h2 className="font-bold text-xl text-gray-800 mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-orange-500 rounded-full" />
          Q-Zone
        </h2>
        <div className="space-y-4">
          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-xl border border-white shadow-inner flex flex-col items-center justify-center border-dashed">
            <div className="w-12 h-12 bg-gray-200 rounded-full mb-3 animate-pulse" />
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
              Advertisement
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RightSideBar;
