import React from "react";

interface StyleCategory {
  id: number;
  name: string;
  image: string;
  className: string;
  mobileClassName: string;
}

const categories: StyleCategory[] = [
  {
    id: 1,
    name: "Casual",
    image: "/causual.png",
    className: "col-span-1 row-span-1",
    mobileClassName: "col-span-2 row-span-1",
  },
  {
    id: 2,
    name: "Formal",
    image: "/formal.png",
    className: "col-span-2 row-span-1",
    mobileClassName: "col-span-2 row-span-1",
  },
  {
    id: 3,
    name: "Party",
    image: "/party.png",
    className: "col-span-2 row-span-1",
    mobileClassName: "col-span-2 row-span-1",
  },
  {
    id: 4,
    name: "Gym",
    image: "/gym.png",
    className: "col-span-1 row-span-1",
    mobileClassName: "col-span-2 row-span-1",
  },
];

const Style: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6">
      <div className="bg-gray-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-black">
          BROWSE BY DRESS STYLE
        </h2>

        {/* Desktop and Tablet Grid */}
        <div className="hidden md:grid md:grid-cols-3 md:grid-rows-2 gap-4 h-[400px]">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`${category.className} relative group overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer bg-white shadow-sm hover:shadow-md transition-all duration-300`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />

              <div className="absolute">
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
                  <h3 className="text-xl sm:text-2xl font-bold text-black bg-white bg-opacity-90 px-2 sm:px-3 py-1 rounded-lg backdrop-blur-sm shadow-sm">
                    {category.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Grid */}
        <div className="md:hidden grid grid-cols-2 gap-3 sm:gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`${category.mobileClassName} relative group overflow-hidden rounded-xl cursor-pointer bg-white shadow-sm hover:shadow-md transition-all duration-300 aspect-[4/3]`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" />

              <div className="absolute top-3 left-3 z-10">
                <h3 className="text-lg font-bold text-black bg-white bg-opacity-90 px-2 py-1 rounded-lg backdrop-blur-sm shadow-sm">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Style;
