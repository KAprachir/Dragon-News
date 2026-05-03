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
      <section>
        <h2 className="font-bold text-xl text-gray-800 mb-4">Login With</h2>
        <div className="flex flex-col gap-3">
          <button className="flex items-center justify-center gap-3 w-full py-2.5 border-2 border-blue-500 text-blue-500 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200">
            <FaGoogle className="text-lg" />
            <span>Login with Google</span>
          </button>

          <button className="flex items-center justify-center gap-3 w-full py-2.5 border-2 border-gray-800 text-gray-800 font-semibold rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-200">
            <FaGithub className="text-lg" />
            <span>Login with Github</span>
          </button>
        </div>
      </section>

      {/* 2. Social Media Section */}
      <section>
        <h2 className="font-bold text-xl text-gray-800 mb-4">Find Us On</h2>
        <div className="flex flex-col border border-gray-200 rounded-lg overflow-hidden">
          <a
            href="#"
            className="flex items-center gap-3 p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-gray-100 rounded-full text-blue-600">
              <FaFacebook />
            </div>
            <span className="font-medium text-gray-600">Facebook</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-gray-100 rounded-full text-blue-400">
              <FaTwitter />
            </div>
            <span className="font-medium text-gray-600">Twitter</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-gray-100 rounded-full text-pink-500">
              <FaInstagram />
            </div>
            <span className="font-medium text-gray-600">Instagram</span>
          </a>
        </div>
      </section>

      {/* 3. Promotional/Q-Zone (Optional but common in news sites) */}
      <section className="bg-gray-100 p-4 rounded-lg">
        <h2 className="font-bold text-xl text-gray-800 mb-4">Q-Zone</h2>
        <div className="space-y-4">
          {/* You can map through images here later */}
          <div className="bg-white p-2 rounded border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 text-center italic">
              Ad / Promotion Space
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RightSideBar;
