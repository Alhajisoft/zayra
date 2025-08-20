import React from "react";

interface Product {
  id: number;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  discount?: string;
}
const products: Product[] = [
  {
    id: 1,
    name: "vertical strip",
    image: "/vertical.png",
    rating: 5.0,
    reviewCount: 150,
    price: 323,
    originalPrice: 232,
    discount: "-20%",
  },
  {
    id: 2,
    name: "Courage Graphic T-shirt",
    image: "/courage.png",
    rating: 4.0,
    reviewCount: 200,
    price: 145,
  },
  {
    id: 3,
    name: "Lose Fit Bermuda Short",
    image: "/loseFit.png",
    rating: 3.0,
    reviewCount: 100,
    price: 80,
  },
  {
    id: 4,
    name: "Faded Skinny Jean",
    image: "/fadedjeans.png",
    rating: 4.5,
    reviewCount: 150,
    price: 210,
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${
            star <= Math.floor(rating)
              ? "text-yellow-400"
              : star === Math.ceil(rating) && rating % 1 !== 0
              ? "text-yellow-400"
              : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const TopSell: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-black">
        TOP SELLING
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className="bg-gray-100 rounded-lg overflow-hidden mb-3 aspect-[3/4]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-gray-900 text-sm">
                {product.name}
              </h3>
              <div className="flex items-center gap-2">
                <StarRating rating={product.rating} />
                <span className="text-gray-500 text-sm">
                  {product.rating}/5
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold  text-black">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-gray-400 text-sm line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product.discount && (
                  <span className="text-red-500  py-1 rounded-full text-xs ">
                    {product.discount}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button className="text-black border border-gray-300 px-8 py-3 rounded-full hover:bg-gray-50 transition-colors duration-200">
          View All
        </button>
      </div>
    </div>
  );
};
export default TopSell;
