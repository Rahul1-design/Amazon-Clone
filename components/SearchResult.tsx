import { Product } from "@/app/types/Product";
import Image from "next/image";
import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const renderStars = (rating: number) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-[#ffa41c]" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-[#ffa41c]" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-[#ffa41c]" />);
    }
  }
  return stars;
};

const SearchResult = ({ filter }: { filter: Product }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-5 hover:shadow-md transition-shadow">
      <div className="flex gap-6 max-md:flex-col">
        {/* Image */}
        <div className="shrink-0 w-[220px] max-md:w-full flex justify-center">
          <Image
            src={filter.image}
            alt={filter.title}
            width={400}
            height={400}
            className="w-[200px] h-[200px] object-contain max-md:w-[160px] max-md:h-[160px]"
          />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-medium text-[#0f1111] hover:text-[#c45500] cursor-pointer line-clamp-2">
            {filter.title}
          </h2>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex items-center gap-0.5 text-sm">
              {renderStars(filter.rating_rate)}
            </div>
            <span className="text-sm text-[#007185] hover:text-[#c45500] cursor-pointer">
              {filter.rating_count.toLocaleString()}
            </span>
          </div>

          {/* Price */}
          <div className="mt-2 flex items-start text-[#0f1111]">
            <span className="text-sm mt-1">$</span>
            <span className="text-2xl font-medium">
              {Math.floor(filter.price)}
            </span>
            <span className="text-sm mt-1">
              {(filter.price % 1).toFixed(2).slice(1)}
            </span>
          </div>

          {/* Description */}
          <p className="mt-2 text-sm text-[#0f1111] line-clamp-2">
            {filter.description}
          </p>

          {/* Category */}
          <span className="inline-block mt-2 text-xs bg-gray-100 text-[#565959] px-2 py-0.5 rounded-full capitalize">
            {filter.category}
          </span>

          {/* Add to cart */}
          <div className="mt-4">
            <button className="bg-[#ffd814] hover:bg-[#f7ca00] text-[#0f1111] text-sm font-medium px-5 py-2 rounded-full transition-colors cursor-pointer">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResult;
