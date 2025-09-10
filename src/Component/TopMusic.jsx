import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { FaStar } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";

export default function TopMusic() {
  const items = [
    {
      id: 1,
      ratting: "4.9",
      productName: "Beginner Guitar Basics",
      personName: "Sarah Johnson",
      location: "Los Angeles, CA",
      i: ["Classical", "Jazz", "Pop"],
      price: "45",
      image:
        "https://i.postimg.cc/PxfGv8sS/58892e3dd4680eee2b5c78538b68f57c9c11adc3.jpg",
    },
    {
      id: 2,
      ratting: "4.8",
      productName: "Saxophone Fundamentals",
      personName: "James Carter",
      location: "New York, NY",
      i: ["Rock", "Blues", "Indie"],
      price: "45",
      image:
        "https://i.postimg.cc/pTQNpY6h/3d3ba83bea6f13b0a00576f0daad645daa83c462.jpg",
    },
    {
      id: 3,
      ratting: "4.7",
      productName: "Violin Made Easy",
      personName: "Emily Thompson",
      location: "Seattle, WA",
      i: ["Classical", "Folk", "World"],
      price: "55",
      image:
        "https://i.postimg.cc/J7cmnmf6/ef6d3e2a0de5f8e6f64a7f763e82f2321898e8e6.jpg",
    },
    {
      id: 4,
      ratting: "4.9",
      productName: "Vocal Training",
      personName: "Michael Anderson",
      location: "Austin, TX",
      i: ["Rock", "Metal", "Hip-Hop"],
      price: "40",
      image:
        "https://i.postimg.cc/FKWdw3ZS/4aee276c11d80164ad96a24824c27b49b263e97d.jpg",
    },
  ];
  return (
    <div className="max-w-[1320px] mx-auto py-10">
      <div className="flex justify-between items-center mx-3">
        <div>
          <h4 className="text-h4">Top Music Teachers</h4>
          <p className="text-sm text-gray-700 py-4">
            Learn from the best instructors in your area
          </p>
        </div>
        <button className="text-[#A67C52] py-1 px-3 border border-[#A67C52] rounded-2xl flex items-center gap-2">
          <p>See all</p>
          <p>
            <GoArrowUpRight size={18} />
          </p>
        </button>
      </div>
      {/* Card */}
      <div className="flex justify-center items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((i) => (
            <div data-aos="fade-up"
              className="bg-white border border-gray-200 rounded-xl"
              key={i?.id}
            >
              <div>
                <div className="relative">
                  <img
                    className="w-[300px] h-[284px] rounded-t-lg pb-4"
                    src={i?.image}
                    alt={i?.productName}
                  />
                  <p className="bg-[#F6F2EE] text-[13px] px-2 py-0.5 rounded-2xl absolute top-3 right-3 flex items-center gap-2">
                    <span>
                      <FaStar size={12} color="#FFAE00" />
                    </span>
                    <span>{i?.ratting}</span>
                  </p>
                </div>
                <div className="px-4">
                  <p className="font-medium text-[18px]">{i?.productName}</p>
                  <p className="text-sm text text-gray-800">{i?.personName}</p>
                  <p className="text-sm text-gray-700 flex items-center py-2 gap-2">
                    <span>
                      <CiLocationOn />
                    </span>
                    <span>{i?.location}</span>
                  </p>
                  <div className="flex items-center gap-2 mb-6">
                    {i?.i.map((u, index) => (
                      <p
                        className="text-[13px] bg-gray-100 px-2 rounded-2xl"
                        key={index}
                      >
                        {u}
                      </p>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pb-3">
                    <div className="flex items-center">
                      <p className="text-xl font-bold">${i?.price}</p>
                      <p className="text-sm text-gray-600">/lesson</p>
                    </div>
                    <div>
                      <button className="text-[#A67C52] py-1 px-3 rounded-2xl flex items-center gap-2">
                        <p>See all</p>
                        <p>
                          <GoArrowUpRight size={18} />
                        </p>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
