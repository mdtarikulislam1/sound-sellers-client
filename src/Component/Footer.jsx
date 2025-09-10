import React from "react";
import { SlSocialFacebook } from "react-icons/sl";
import { FaTwitter } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { AiOutlineYoutube } from "react-icons/ai";
import { MdOutlineSecurity } from "react-icons/md";
import { VscArchive } from "react-icons/vsc";
import { FaStrava } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="bg-[#1F1F1F] px-3 py-20">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-20">
          {/* icon and text */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center">
              <img
                className="w-16 h-10"
                src="https://i.ibb.co.com/mCsNZsG7/images-removebg-preview.png"
                alt="Company logo"
              />
              <h4 className="text-2xl text-white font-bold">SoundSellers</h4>
            </div>
            <p className="text-[13px] text-[#A8A29E]">
              The premier marketplace for musical instruments and equipment.
              Connect with musicians, find your perfect gear, and grow your
              musical journey.
            </p>
            <div className="flex items-center gap-3 text-gray-400 text-xl my-2">
              <SlSocialFacebook />
              <FaTwitter />
              <CiTwitter />
              <AiOutlineYoutube />
            </div>
          </div>
          {/* Market place */}
          <div className="">
            <h4 className="text-gray-200 font-semibold">Marketplace</h4>
            <ul className="text-[#A8A29E] text-sm">
              <li>
                <a href="">Guitars</a>
              </li>
              <li>
                <a href="">Keyboards</a>
              </li>
              <li>
                <a href="">Drums</a>
              </li>
              <li>
                <a href="">Audio Equipment</a>
              </li>
              <li>
                <a href="">Sell Your Gear</a>
              </li>
            </ul>
          </div>
          {/* Support */}
          <div className="">
            <h4 className="text-gray-200 font-semibold">Support</h4>
            <ul className="text-[#A8A29E] text-sm">
              <li>
                <a href="">Contact Us</a>
              </li>
              <li>
                <a href="">FAQ’s</a>
              </li>
              <li>
                <a href="">About Us</a>
              </li>
            </ul>
          </div>
          {/* mail */}
          <div >
            <h4 className="text-white font-semibold">Stay Updated</h4>
            <p className="text-[13px] text-[#A8A29E] py-2">Get the latest deals and music news delivered to your inbox.</p>
            <div></div>
           <form className="flex items-center gap-2">
             <input className="bg-[#F6F2EE] py-2 px-4 rounded-lg" type="email" placeholder="Enter your email" name="" id="" />
             <button className="bg-[#A67C52] rounded-lg text-white py-2 px-4" type="submit">Submit</button>
           </form>
          </div>
        </div>
        {/* coppy right */}
        <div className="border-t border-gray-500 my-8">
          <div className="flex justify-between flex-col md:flex-row text-[#A8A29E] text-sm mt-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <MdOutlineSecurity />
                <p>Secure Payments</p>
              </div>
              <div className="flex items-center gap-1">
                <FaStrava />
                <p>Fast Shipping</p>
              </div>
            </div>
            <div>
              <p>© 2024 SoundSellers. All rights reserved.</p>
            </div>
            <div className="flex gap-2 items-center">
              <VscArchive />
              <p>stripe</p>
              <p>paypal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
