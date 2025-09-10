import React from "react";

import { LiaGuitarSolid } from "react-icons/lia";
import { FaKeyboard } from "react-icons/fa";
import { FaDrumSteelpan } from "react-icons/fa6";
import { FaHeadphones } from "react-icons/fa";
import { HiOutlineMicrophone } from "react-icons/hi";
import { GiRocket } from "react-icons/gi";

export default function Shop() {
  const items = [
    {
      id: 1,
      icon: <LiaGuitarSolid />,
      name: "Guitars",
      totalItems: "12,500+ items",
      className: "bg-[#FFEDD4] text-[#F54900]",
    },
    {
      id: 2,
      icon: <FaKeyboard />,
      name: "Keyboards",
      totalItems: "8,200+ items",
      className: "bg-[#DBEAFE] text-[#155DFC]",
    },
    {
      id: 3,
      icon: <FaDrumSteelpan />,
      name: "Drums",
      totalItems: "6,800+ items",
      className: "bg-[#FFE2E2] text-[#E7000B]",
    },
    {
      id: 4,
      icon: <FaHeadphones />,
      name: "Audio Equipment",
      totalItems: "15,300+ items",
      className: "bg-[#F3E8FF] text-[#9810FA]",
    },
    {
      id: 5,
      icon: <HiOutlineMicrophone />,
      name: "Microphones",
      totalItems: "4,100+ items",
      className: "bg-[#DCFCE7] text-[#00A63E]",
      iconColor: "",
    },
    {
      id: 6,
      icon: <GiRocket />,
      name: "Others",
      totalItems: "3,200+ items",
      className: "bg-[#FEF9C2] text-[#D08700]",
    
    },
  ];
  return (
    <div className="text-center max-w-[1320px] mx-auto mt-24">
      <h4 className=" pb-2 text-h4">
        Shop by Category
      </h4>
      <p>
        Discover thousands of musical instruments and equipment <br /> from
        trusted sellers worldwide
      </p>

    <div className="flex justify-center items-center">
        <div className="my-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mx-3">
        {items.map((item) => (
          <div data-aos="zoom-in-down" className="bg-white shadow-lg border border-gray-200 flex flex-col justify-center items-center rounded-lg p-5 max-w-50" key={item?.id}>
           <div className={`${item?.className} w-10 h-10 flex justify-center items-center rounded-lg`}>{item.icon}</div>
           <p className="font-semibold text-lg pt-3">{item?.name}</p>
           <p className="text-sm">{item?.totalItems}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}
