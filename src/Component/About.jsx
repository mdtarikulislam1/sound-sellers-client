import React from "react";
import { MdOutlineSecurity } from "react-icons/md";
import { MdOutlinePriceCheck } from "react-icons/md";
import { HiUserCircle } from "react-icons/hi2";

export default function About() {
  const items = [
    {
      id: 1,
      icon: <MdOutlineSecurity />,
      h: "Secure Transactions",
      p: "Every purchase is protected with our buyer guarantee and secure payment processing.",
      s: "bg-[#DCFCE7] text-[#00A63E]",
    },
    {
      id: 2,
      icon: <MdOutlinePriceCheck />,
      h: "Best Prices",
      p: "Compare prices across sellers and get the best deals on quality instruments.",
      s: "bg-[#FEF9C2] text-[#D08700]",
    },
    {
      id: 3,
      icon: <HiUserCircle />,
      h: "Quality Guaranteed",
      p: "All instruments are inspected and verified for authenticity and condition.",
      s: "bg-[#F3E8FF] text-[#9810FA]",
    },
  ];
  return (
    <section className="bg-[#F9FAFB] py-20">
      <div className="max-w-[1320px] mx-auto px-3 align-item">
        <div>
          <h4 className="text-h4 text-center pb-2">
            Why Choose SoundSellers?
          </h4>
          <p>
            We're more than just a marketplace - we're your trusted partner in
            your musical journey
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {items?.map((i) => (
            <div key={i?.id} className="flex flex-col items-center">
              <div className={`${i?.s} p-4 flex rounded-xl mt-14`}>{i?.icon}</div>
              <p className="text-center font-semibold text-xl py-2">{i?.h}</p>
              <p className="text-center">{i?.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
