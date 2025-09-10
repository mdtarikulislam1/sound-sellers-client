import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { CiLocationOn } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineCarRental } from "react-icons/md";
import { MdVerified } from "react-icons/md";

export default function Trending() {
  const items = [
    {
      id: 1,
      image:
        "https://i.postimg.cc/sxc4Qvz4/dbad36bf7064040596aff92f52a050a8b387bf4b.jpg",
      name: "Fender Player Stratocaster",
      price: "899",
      btn2t: "Great Deal",
      btn1t: "Shop",
      btn2s: "bg-[#17B26A]",
    },
    {
      id: 2,
      image:
        "https://i.postimg.cc/HkK47qqR/a85165fd0d53fa394db7beab3e97856584d8a68b.jpg",
      name: "Gibson Les Paul Standard",
      price: "50",
      cat: "/day",
      btn2t: "Hot Deal",
      btn2s: "bg-[#F04438]",
      mainbtntt: "Rent now",
    },
    {
      id: 3,
      image:
        "https://i.postimg.cc/Dz9gR95L/53ef2880f4fe11b736e4a059bfd7107e7421908f.jpg",
      name: "Ibanez RG550",
      price: "899",
      btn1t: "Shop",
      btn2t: "Fair Price",
      btn2s: "bg-[#2B7FFF]",
    },
    {
      id: 4,
      image:
        "https://i.postimg.cc/0jF2CC9k/04afa641d4bd7aee4233861512955d3f9da25ed1-1.jpg",
      name: "Yamaha Pacifica 112V",
      price: "80",
      cat: "/day",
      btn2t: "Hot Deal",
      btn2s: "bg-[#F04438]",
      mainbtntt: "Rent now",
    },
    {
      id: 5,
      image:
        "https://i.postimg.cc/9FhkD7dZ/270358fb413ce41e986985917e12cb2c888dba7e.jpg",
      name: "PRS SE Custom 24",
      price: "799",
      btn2t: "Fair Price",
      btn2s: "bg-[#2B7FFF]",
    },
    {
      id: 6,
      image:
        "https://i.postimg.cc/sgy1Hwpx/6e6e62c2404d5c52364cc0d364b33914149db345-1.jpg",
      name: "Fender Jazzmaster",
      price: "60",
      cat: "/day",
      btn2t: "Fair Price",
      btn2s: "bg-[#2B7FFF]",
    },
    {
      id: 7,
      image:
        "https://i.postimg.cc/wTDdPzVc/ecf28e20014e87ad834722b6dd236deda7388f83.jpg",
      name: "Epiphone Les Paul Studio",
      price: "100",
      cat: "/day",
      btn2t: "Great Deal",
      btn1t: "Shop",
      btn2s: "bg-[#17B26A]",
      mainbtntt: "Rent Now",
    },
    {
      id: 8,
      image:
        "https://i.postimg.cc/3RqLryK4/48450c05ab5f4b002cbf9fb184d4d919a36a6dbf.jpg",
      name: "Jackson Dinky DK2",
      price: "799",
      btn2t: "Fair Price",
      btn1t: "Shop",
      btn2s: "bg-[#17B26A]",
    },
  ];
  return (
    <div className="bg-[#F9FAFB] my-4">
      <div className="max-w-[1320px] mx-auto py-10 px-3">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-h4">Trending Now</h4>
            <p className="text-gray-800 py-4">
              Hot deals that musicians are loving
            </p>
          </div>
          <button className="text-[#A67C52] py-1 px-3 border border-[#A67C52] rounded-2xl flex items-center gap-2">
            <p>See all</p>{" "}
            <p>
              <GoArrowUpRight size={18} />
            </p>
          </button>
        </div>
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map((i) => (
              <div data-aos="zoom-out-up"
                className="bg-white shadow border  border-gray-200 rounded-t-lg"
                key={i?.id}
              >
                <div className="">
                  <div>
                    <div className="relative">
                      {/* image */}
                      <img
                        className="rounded-t-lg w-[300px] h-[284px] pb-4"
                        src={i?.image}
                        alt=""
                      />

                      {/* overlay top left-right */}
                      <div className="absolute top-3  w-full px-3 flex justify-between items-center">
                        <button>
                          {i?.btn1t ? (
                            <span className="bg-[#F6F2EE] py-1 px-2 rounded-2xl text-[13px] text-[#A67C52] flex items-center gap-2">
                              <span>{i?.btn1t}</span>
                              <span>
                                <MdVerified />
                              </span>
                            </span>
                          ) : (
                            ""
                          )}
                        </button>
                        <button
                          className={`${i?.btn2s} flex justify-end rounded-2xl py-1 px-2 text-white text-[13px]`}
                        >
                          {i?.btn2t}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="px-3">
                    <p className="text-gray-700 font-semibold text-lg">
                      {i?.name}
                    </p>
                    <p className="text-sm flex items-center gap-1 py-2">
                      <span>
                        <CiLocationOn />
                      </span>
                      <span>Los Angeles, CA</span>
                    </p>
                    <p className="flex items-center">
                      <span className="font-bold text-xl">${i?.price}</span>
                      <span>{i?.cat ? <span>{i?.cat}</span> : ""}</span>
                    </p>
                  </div>
                  <div className="px-3 py-4">
                    <div>
                      <button className="bg-[#A67C52] px-3 py-1 rounded-lg w-full text-white">
                        <span>
                          {i?.mainbtntt ? (
                            <span className="flex justify-center items-center gap-2">
                              <span>
                                <MdOutlineCarRental />
                              </span>
                              <span>Rent Now</span>
                            </span>
                          ) : (
                            <span className="flex justify-center items-center gap-3">
                              <span>
                                <FaShoppingCart />
                              </span>
                              <span>Buy Now</span>
                            </span>
                          )}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
