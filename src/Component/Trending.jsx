import React from "react";
import { GoArrowUpRight } from "react-icons/go";

export default function Trending() {

const items = [
    {
        id:1,
        image:'',
        name:'Fender Player Stratocaster',
        price:'899',
        btn2t:'Great Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#17B26A]',
        mainbtnt:'Rent now'
    },
    {
        id:1,
        image:'',
        name:'Gibson Les Paul Standard',
        price:'50/day',
        btn2t:'Hot Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#F04438]',
    },
    {
        id:1,
        image:'',
        name:'Fender Player Stratocaster',
        price:'899',
        btn2t:'Great Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#17B26A]',
    },
    {
        id:1,
        image:'',
        name:'Fender Player Stratocaster',
        price:'899',
        btn2t:'Great Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#17B26A]',
    },
    {
        id:1,
        image:'',
        name:'Fender Player Stratocaster',
        price:'899',
        btn2t:'Great Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#17B26A]',
    },
    {
        id:1,
        image:'',
        name:'Fender Player Stratocaster',
        price:'899',
        btn2t:'Great Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#17B26A]',
    },
    {
        id:1,
        image:'',
        name:'Fender Player Stratocaster',
        price:'899',
        btn2t:'Great Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#17B26A]',
    },
    {
        id:1,
        image:'',
        name:'Fender Player Stratocaster',
        price:'899',
        btn2t:'Great Deal',
         btn1:'text-yellow-800 bg-yellow-50',
        btn2s:'bg-[#17B26A]',
    },
]    
  return (
    <div className="bg-[#F9FAFB] my-4">
      <div className="max-w-[1320px] mx-auto py-10 px-3">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-bold text-3xl">Trending Now</h4>
            <p className="text-gray-800 py-4">
              Hot deals that musicians are loving
            </p>
          </div>
          <button className="text-yellow-900 py-1 px-3 border border-yellow-800 rounded-2xl flex items-center gap-2">
            <p>See all</p>{" "}
            <p>
              <GoArrowUpRight size={18} />
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
