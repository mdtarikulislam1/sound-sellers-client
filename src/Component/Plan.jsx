import React from "react";
import { FaUserFriends } from "react-icons/fa";
import { FaCrown } from "react-icons/fa";
import { IoIosCheckmark } from "react-icons/io";
import { FaTimes } from "react-icons/fa";

export default function Plan() {
  const item = [
    {
      id: 1,
      icon: <FaUserFriends />,
      iconbg: "bg-[#F1F2F4]",
      name: "Free Sellers",
      cat: "Free",
      des: "Perfect for getting started Sellers",
      discount: "",
      rightt: [
        "Up to 5 product listings",
        "Profile name, profile picture, short bio",
        "Default marketplace branding",
      ],
      crost: ["Analytics dashboard", "Storefront customization"],
      btnt: "Get Started Free",
      btns: "bg-[#FFFFFF] border border-gray-200",
    },
    {
      id: 2,
      icon: <FaCrown />,
      iconbg: "bg-[#A67C52] text-white",
      name: "Premium Sellers",
      cat: "$29",
      time: "/month",
      discount: "10%OFF",
      des: "For growing sellers",
      rightt: [
        "Everything in Free +",
        "Up to 50 product listings",
        "Buyers can message the seller",
        "Storefront banner",
        "Analytics dashboard",
        "Rent option with deposit handling",
        "Boosted search visibility",
      ],
      crost: [],
      btnt: "Start Premium",
      btns: "bg-[#A67C52] text-white",
    },
  ];
  return (
    <div className="bg-[#F6F2EE]">
      <div className="px-3 py-14">
        <h4 className="text-h4 text-center py-3">Choose Your Seller Plan</h4>
        <p className="text-center">
          Grow your business with the right tools. Start free and scale as you
          grow.
        </p>
        <div className="align-item">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {item.map((i) => (
              <div
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
                className="py-4 px-6 max-w-[339px] relative bg-white border border-gray-300 rounded-lg"
                key={i?.id}
              >
                {i?.discount ? (
                  <p className="bg-green-500 absolute top-0 right-0 text-white text-[12px] px-2 py-0.5">
                    {i?.discount}
                  </p>
                ) : (
                  ""
                )}
                <div className="flex flex-col justify-center items-center">
                  <div className={`${i?.iconbg} p-3 rounded-full`}>
                    {i?.icon}
                  </div>
                  <p className="text-xl font-lg py-1">{i?.name}</p>
                  <p>{i?.des}</p>
                  <p className="flex items-center">
                    <span className="font-semibold text-2xl">{i?.cat}</span>
                    <span>{i?.time}</span>
                  </p>
                </div>
                <div className="flex flex-col items-start mb-20">
                  <div className="mt-8">
                    {i?.rightt.map((a, index) => (
                      <div className="mt-2" key={index}>
                        <p className="flex items-center text-nowrap">
                          <span>
                            <IoIosCheckmark size={25} color="green" />
                          </span>
                          <span>{a}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                  <div>
                    {i?.crost.map((t, index) => (
                      <p className="flex items-center mt-2 gap-1" key={index}>
                        <span>
                          <FaTimes color="red" size={14} />
                        </span>
                        <span>{t}</span>
                      </p>
                    ))}
                  </div>
                </div>
                <button
                  className={`bottom-6 absolute left-2 right-2 rounded-lg py-1 ${i?.btns}`}
                >
                  {i?.btnt}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
