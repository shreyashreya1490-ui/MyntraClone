
import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

function Wishlist() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[85vh] w-full bg-white flex justify-center items-center">

      <div className="w-full max-w-450px text-center px-4">

        <h2 className="text-lg font-bold text-[#282c3f] mb-5">
          PLEASE LOG IN
        </h2>

        <p className="text-[17px] text-gray-400">
          Login to view items in your wishlist.
        </p>

        {/* Illustration */}
        <div className="h-[190px flex justify-center items-center">

          <div className="relative w-[85px h-[105px border-[3px] border-[#78dfc8] rounded-xl flex justify-center items-center rotate-[-4deg]">

            <Heart size={38} className="text-yellow-400" />

            <span className="absolute top-2 right-2 text-[#78dfc8]">
              ✦
            </span>

          </div>

        </div>

        {/* Login Button */}
        <button
          onClick={() => navigate("/profile")}
          className="w-[160px h-[53px border border-blue-600 text-blue-600 font-bold rounded hover:bg-blue-50"
        >
          LOGIN
        </button>

      </div>

    </div>
  );
}

export default Wishlist;
