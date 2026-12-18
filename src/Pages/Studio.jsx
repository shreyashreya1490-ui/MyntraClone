
import React from "react";
import {ArrowLeft,Bookmark,Settings,Search,Heart,MessageCircle,Send} from "lucide-react";

import studio1 from "../assets/studio1.jpg";
import studio2 from "../assets/studio2.jpg";
import studio3 from "../assets/studio3.jpg";
import studio4 from "../assets/studio4.jpg";

const posts = [
  {
    id: 1,
    name: "Akansha",
    image: studio1,
    caption: "My Fashion Look"
  },
  {
    id: 2,
    name: "Fashion Diary",
    image: studio2,
    caption: "Traditional Look"
  },
  {
    id: 3,
    name: "Style Stories",
    image: studio3,
    caption: "Modern Fashion"
  },
  {
    id: 4,
    name: "Daily Fashion",
    image: studio4,
    caption: "Casual Outfit"
  }
];

function Studio() {
  return (
    <div className="w-full min-h-screen bg-gradient-to from-[#fff0f5] via-[#fff4f1] to-[#fff0e8] py-7 px-4">

      {/* All Posts Center */}
      <div className="w-full flex flex-col items-center gap-8">

        {posts.map((post) => (

          <div
            key={post.id}
            className="w-full max-w-[400px bg-white shadow-sm overflow-hidden"
          >

            {/* Studio Header */}
            <div className="h-[58px flex items-center justify-between px-4 border-b border-gray-200">

              <div className="flex items-center gap-4">
                <ArrowLeft size={23} className="text-gray-600" />

                <h2 className="text-base font-bold text-[#282c3f]">
                  Studio
                </h2>
              </div>

              <div className="flex items-center gap-5">
                <Bookmark size={21} />
                <Settings size={22} />
                <Search size={22} />
              </div>

            </div>

            {/* User Details */}
            <div className="h-[52px flex items-center justify-between px-3">

              <div className="flex items-center gap-2">

                <div className="w-9 h-9 rounded-full border-2 border-pink-300 flex items-center justify-center bg-pink-100 text-pink-500 font-bold">
                  {post.name.charAt(0)}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[13px] font-bold text-[#282c3f]">
                      {post.name}
                    </h3>

                    <span className="text-gray-300">•</span>

                    <span className="text-[13px] text-pink-500 font-bold cursor-pointer">
                      Follow
                    </span>
                  </div>

                  <p className="text-[10px] text-gray-400">
                    Dec 17, 2026 at 3:01 PM
                  </p>
                </div>

              </div>

            </div>

            {/* Post Image */}
            <img
              src={post.image}
              alt={post.caption}
              className="block w-full h-[420px object-cover object-center"
            />

            {/* Post Actions */}
            <div className="px-4 py-3">

              <div className="flex items-center gap-4 mb-2">
                <Heart size={22} className="cursor-pointer" />
                <MessageCircle size={22} className="cursor-pointer" />
                <Send size={21} className="cursor-pointer" />
                <Bookmark size={21} className="ml-auto cursor-pointer" />
              </div>

              <p className="text-sm font-bold text-[#282c3f]">
                {post.name}
              </p>

              <p className="text-sm text-gray-600">
                {post.caption}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Studio;
