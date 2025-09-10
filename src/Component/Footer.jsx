import React from "react";
import { SlSocialFacebook } from "react-icons/sl";
import { FaTwitter, FaStrava } from "react-icons/fa";
import { AiOutlineYoutube } from "react-icons/ai";
import { MdOutlineSecurity } from "react-icons/md";
import { VscArchive } from "react-icons/vsc";

export default function Footer() {
  return (
    <footer className="bg-[#1F1F1F] px-6 py-12">
      <div className="max-w-[1320px] mx-auto">
        {/* Grid Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* 1. Logo + Social */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <img
                className="w-16 h-10"
                src="https://i.ibb.co/mCsNZsG7/images-removebg-preview.png"
                alt="Company logo"
              />
              <h4 className="text-2xl text-white font-bold">SoundSellers</h4>
            </div>
            <p className="text-[#A8A29E] text-sm">
              The premier marketplace for musical instruments and equipment.
              Connect with musicians, find your perfect gear, and grow your
              musical journey.
            </p>
            <div className="flex gap-3 text-gray-400 text-xl flex-wrap">
              <SlSocialFacebook />
              <FaTwitter />
              <AiOutlineYoutube />
            </div>
          </div>

          {/* 2. Marketplace */}
          <div>
            <h4 className="text-gray-200 font-semibold mb-2">Marketplace</h4>
            <ul className="text-[#A8A29E] text-sm space-y-1">
              <li><a href="">Guitars</a></li>
              <li><a href="">Keyboards</a></li>
              <li><a href="">Drums</a></li>
              <li><a href="">Audio Equipment</a></li>
              <li><a href="">Sell Your Gear</a></li>
            </ul>
          </div>

          {/* 3. Support */}
          <div>
            <h4 className="text-gray-200 font-semibold mb-2">Support</h4>
            <ul className="text-[#A8A29E] text-sm space-y-1">
              <li><a href="">Contact Us</a></li>
              <li><a href="">FAQ’s</a></li>
              <li><a href="">About Us</a></li>
            </ul>
          </div>

          {/* 4. Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-2">Stay Updated</h4>
            <p className="text-[#A8A29E] text-sm mb-3">
              Get the latest deals and music news delivered to your inbox.
            </p>
            <form className="flex flex-col 2xl:flex-row gap-2 w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="py-2 px-4 rounded-lg flex-1 bg-white"
              />
              <button className="bg-[#A67C52] w-40 text-white py-2 px-4 rounded-lg">
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-500 my-8"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center flex-wrap gap-4 text-[#A8A29E] text-sm">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-1">
              <MdOutlineSecurity />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center gap-1">
              <FaStrava />
              <span>Fast Shipping</span>
            </div>
          </div>
          <div>© 2024 SoundSellers. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-2">
            <VscArchive />
            <span>stripe</span>
            <span>paypal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
