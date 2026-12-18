
import React, { useState } from "react";
import offerBanner from "../assets/offer-banner.jpg";

function Profile() {
  const [mobile, setMobile] = useState("");
  const [agree, setAgree] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mobile.length !== 10) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    if (!agree) {
      alert("Please accept Terms and Privacy Policy");
      return;
    }

    alert("Connect OTP API here");
  };

  return (
    <div className="w-full min-h-[calc(100vh-85px)] bg-gradient-to from-[#fff0f5] via-[#fff5f4] to-[#fff0e8] flex justify-center items-start px-4 pt-7 pb-10">

      {/* Main Login Card */}
      <div className="w-full max-w-[400px bg-white shadow-sm">

        {/* Offer Banner */}
        <img
          src={offerBanner}
          alt="Myntra Offer"
          className="w-full h-[160px object-cover object-center"
        />

        {/* Login Form */}
        <div className="px-9 pt-9 pb-14">

          {/* Heading */}
          <h2 className="text-[19px] text-[#424553] mb-7">
            <span className="font-bold">Login</span>
            <span className="font-normal"> or </span>
            <span className="font-bold">Signup</span>
          </h2>

          <form onSubmit={handleSubmit}>

            {/* Mobile Number */}
            <div className="w-full h-[42px border border-[#d4d5d9] flex items-center px-3 gap-3">

              <span className="text-sm text-gray-400">
                +91
              </span>

              <span className="text-gray-400">
                |
              </span>

              <input
                type="tel"
                placeholder="Mobile Number"
                maxLength={10}
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value.replace(/\D/g, ""))
                }
                className="w-full h-full outline-none text-sm text-[#282c3f] placeholder:text-gray-400"
              />

              <span className="text-[#ff3f6c] text-sm">
                *
              </span>

            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-3 mt-6 mb-6">

              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-[3px w-[14px h-[14px accent-[#ff3f6c] cursor-pointer"
              />

              <p className="text-[13px] text-[#535766] leading-[20px">

                By continuing, I agree to the

                <strong className="text-[#ff3f6c]">
                  {" "}Terms of Use{" "}
                </strong>

                &

                <strong className="text-[#ff3f6c]">
                  {" "}Privacy Policy{" "}
                </strong>

                and I am above 18 years old.

              </p>

            </div>

            {/* Continue Button */}
            <button
              type="submit"
              disabled={!agree || mobile.length !== 10}
              className={`w-full h-[42px text-white text-sm font-bold transition
                ${
                  agree && mobile.length === 10
                    ? "bg-[#ff3f6c] hover:bg-pink-600 cursor-pointer"
                    : "bg-[#96999e] cursor-not-allowed"
                }`}
            >
              CONTINUE
            </button>

          </form>

          {/* Help */}
          <p className="text-[13px] text-[#535766] mt-7">
            Have trouble logging in?

            <strong className="text-[#ff3f6c] cursor-pointer">
              {" "}Get help
            </strong>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Profile;
