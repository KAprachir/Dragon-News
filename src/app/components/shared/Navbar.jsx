import Link from "next/link";
import userAvater from "@/assets/user.png";
import Image from "next/image";
import Navlink from "./Navlink";

const Navbar = () => {
  return (
    <div className="flex justify-between container mx-auto mt-6">
      <div></div>
      <ul className="flex justify-between items-center gap-5 text-gray-700">
        <li>
          <Navlink href="/">Home</Navlink>
        </li>
        <li>
          <Navlink href="/about">About</Navlink>
        </li>
        <li>
          <Navlink href="/career">Career</Navlink>
        </li>
      </ul>
      <div className="flex items-center gap-2">
        <Image src={userAvater} alt="User Avatar" width={40} height={40} />
        <button className="btn bg-purple-500 text-white">
          <Link href="/login">Login</Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
