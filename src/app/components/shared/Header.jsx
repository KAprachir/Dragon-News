import logo from "@/assets/logo.png";
import Image from "next/image";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="text-center py-10 space-y-4">
      <div className="flex justify-center">
        <Image
          src={logo}
          alt="Dragon News Logo"
          width={450}
          height={150}
          className="mx-auto drop-shadow-sm transition-transform hover:scale-[1.02] duration-500"
          priority
        />
      </div>
      <p className="text-gray-500 font-medium text-lg italic">
        Journalism Without Fear or Favour
      </p>
      <div className="inline-block px-6 py-1.5 bg-gray-100 rounded-full">
        <p className="text-gray-700 font-bold tracking-wide">
          {format(new Date(), "EEEE, MMMM dd, yyyy")}
        </p>
      </div>
    </div>
  );
};

export default Header;
