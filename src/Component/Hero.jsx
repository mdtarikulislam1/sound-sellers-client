import React from "react";

export default function Hero() {
  return (
    <div
      className="w-full h-[824px] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://i.ibb.co/7JsfbZhY/JBL-e-Comm-JBLPro-Category-Headers-Passive-PA-800x400.jpg')",
      }}
    >
      <div className="flex justify-start items-center h-full max-w-[1320px] mx-auto px-3">
        <div>
          <h2 className="text-white text-3xl sm:text-5xl font-bold">Your Sound, Your Story</h2>
          <p className="text-gray-50 py-6">
            Buy, sell, and rent musical instruments from trusted <br /> sellers.
            Connect with top music teachers and find your <br /> perfect sound.
          </p>
          <div className="flex gap-5 mt-6">
            <button className="bg-yellow-700 py-2 px-4 rounded-3xl text-white">Shop Now</button>
            <button className="border border-yellow-600 py-2 px-4 rounded-3xl text-white">Find Lessons</button>
          </div>
          <div className="flex flex-wrap gap-8 text-white mt-36">
            <di>
                <h4 className="font-semibold text-3xl text-center">50K+</h4>
                <p>Active Listings</p>
            </di>
            <div>
                <h4 className="font-semibold text-3xl text-center">15K+</h4>
                <p>Happy Musicians</p>
            </div>
            <div>
                <h4 className="font-semibold text-3xl text-center">500K+</h4>
                <p>Music Teachers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
