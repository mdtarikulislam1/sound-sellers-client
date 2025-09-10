import { FaSearch, FaComments, FaShoppingCart, FaMusic } from "react-icons/fa";

export default function HowWorks() {
  const steps = [
    {
      id: 1,
      icon: <FaSearch />,
      bg: "bg-blue-100 text-blue-600",
      title: "Browse & Discover",
      desc: "Search thousands of instruments, equipment, and music teachers in your area or online.",
    },
    {
      id: 2,
      icon: <FaComments />,
      bg: "bg-green-100 text-green-600",
      title: "Connect & Chat",
      desc: "Message sellers directly, ask questions, and negotiate prices in our secure chat system.",
    },
    {
      id: 3,
      icon: <FaShoppingCart />,
      bg: "bg-purple-100 text-purple-600",
      title: "Buy or Rent",
      desc: "Purchase outright or rent instruments with flexible terms. All transactions are protected.",
    },
    {
      id: 4,
      icon: <FaMusic />,
      bg: "bg-red-100 text-red-600",
      title: "Make Music",
      desc: "Start playing, learning, and creating music with your new gear or lessons.",
    },
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">How It Works</h2>
        <p className="text-gray-600 mt-2 mb-10">
          Getting started with SoundSellers is simple. Follow these easy steps
          to find your perfect instrument or teacher.
        </p>

        <div className="relative">
          <div className="border-b-2 absolute top-5 left-30 border-gray-300 w-full hidden lg:flex lg:max-w-[760px] xl:max-w-[880px]"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {steps.map((step) => (
              <div
                key={step.id}
                className="flex flex-col items-center relative"
              >
                {/* icon with number badge */}
                <div
                  className={`relative p-3 flex items-center justify-center rounded-full z-10 ${step.bg}`}
                >
                  <span className="text-xl">{step.icon}</span>
                  <span className="absolute -top-1 -right-1 bg-[#A67C52] text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                    {step.id}
                  </span>
                </div>

                {/* title + description */}
                <h3 className="font-semibold mt-4">{step.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        className="relative max-w-[1320px] mx-auto flex justify-center items-center my-14 px-3 rounded-2xl py-20"
        style={{
          backgroundImage:
            "url('https://i.postimg.cc/zfKF2BmC/319801bc8ec2662753af3cdce0236e2ff2843b3f.jpg')",

          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50 rounded-2xl"></div>

        {/* Text */}
        <div className="relative">
          <h4 className="text-center text-2xl md:text-3xl font-bold text-white">
            Discover, Learn & Play with SoundSellers
          </h4>
          <p className="text-center text-white py-2">
            Find your perfect instrument, learn from expert-led courses,
            <br /> and join a vibrant community of music lovers.
          </p>
          <div className="flex justify-center items-center gap-3">
            <button className="bg-[#A67C52] px-4 py-1.5 rounded-4xl text-white">Browse Instruments</button>
            <button className="px-4 py-1.5 rounded-4xl text-white border border-[#A67C52]">Explore Courses</button>
          </div>
        </div>
      </div>
    </div>
  );
}
