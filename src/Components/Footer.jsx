
import React from "react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#fafbfc] text-[#696b79] mt-12">

      <div className="max-w-[1200px mx-auto px-5 py-12">

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

          {/* ONLINE SHOPPING */}
          <div>
            <h3 className="text-black font-bold text-xs mb-6">
              ONLINE SHOPPING
            </h3>

            <ul className="space-y-3 text-sm">
              {[
                "Men",
                "Women",
                "Kids",
                "Home & Living",
                "Beauty",
                "Gift Cards",
                "Myntra Insider",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-pink-600">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* USEFUL LINKS */}
          <div>
            <h3 className="text-black font-bold text-xs mb-6">
              USEFUL LINKS
            </h3>

            <ul className="space-y-3 text-sm">
              {[
                "Contact Us",
                "FAQ",
                "T&C",
                "Terms Of Use",
                "Track Orders",
                "Shipping",
                "Cancellation",
                "Returns",
                "Privacy Policy",
                "Grievance Officer",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-pink-600">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CUSTOMER POLICIES */}
          <div>
            <h3 className="text-black font-bold text-xs mb-6">
              CUSTOMER POLICIES
            </h3>

            <ul className="space-y-3 text-sm">
              {[
                "Contact Us",
                "FAQ",
                "T&C",
                "Terms Of Use",
                "Track Orders",
                "Shipping",
                "Cancellation",
                "Returns",
                "Privacy Policy",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-pink-600">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* APP DOWNLOAD */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-black font-bold text-xs mb-6">
              EXPERIENCE MYNTRA APP ON MOBILE
            </h3>

            <div className="flex flex-wrap gap-3 mb-8">
              <a href="https://play.google.com/store" target="_blank" rel="noreferrer">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="w-36 h-11 object-contain"
                />
              </a>

              <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on App Store"
                  className="w-36 h-11 object-contain"
                />
              </a>
            </div>

            <h3 className="text-black font-bold text-xs mb-5">
              KEEP IN TOUCH
            </h3>

            <div className="flex gap-5 text-xl text-gray-600">
              <a href="#" aria-label="Facebook" className="hover:text-pink-600">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-600">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-pink-600">
                <FaTwitter />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-pink-600">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* GUARANTEE */}
          <div className="col-span-2 md:col-span-1 space-y-7">

            <div className="flex gap-3 items-start">
              <span className="text-3xl">🏅</span>
              <p className="text-sm leading-6">
                <strong className="text-black">
                  100% ORIGINAL
                </strong>
                <br />
                guarantee for all products at myntra.com
              </p>
            </div>

            <div className="flex gap-3 items-start">
              <span className="text-3xl">🔄</span>
              <p className="text-sm leading-6">
                <strong className="text-black">
                  Return within 14 days
                </strong>
                <br />
                of receiving your order
              </p>
            </div>

          </div>

        </div>

        {/* POPULAR SEARCHES */}
        <div className="border-t border-gray-200 mt-12 pt-7">

          <h3 className="text-black font-bold text-xs mb-4">
            POPULAR SEARCHES
          </h3>

          <p className="text-sm leading-7">
            T-Shirts | Shirts | Jeans | Shoes | Dresses | Sarees |
            Kurtas | Jackets | Tops | Watches | Handbags |
            Sneakers | Sports Shoes | Makeup | Beauty Products |
            Fashion Accessories | Kids Clothing
          </p>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-200 mt-7 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

          <p>
            © 2026 www.myntra.com. All rights reserved.
          </p>

          <p>
            Made with ❤️ for Fashion Lovers
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
