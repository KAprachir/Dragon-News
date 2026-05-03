import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div className="h-[80vh] flex justify-center items-center flex-col gap-5">
      <h2 className="font-bold text-5xl text-purple-500">Page Not Found</h2>
      <Link href="/">
        <button className="btn bg-purple-500 text-white">Go Home</button>
      </Link>
    </div>
  );
};

export default NotFound;
