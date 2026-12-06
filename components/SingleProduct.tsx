"use client";

import { Product } from "@/app/types/Product";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiChevronRight, FiTruck, FiShield, FiRotateCcw } from "react-icons/fi";
import { LuShoppingCart } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import Rating from "./shared/Rating";

function SingleProduct({ singleProduct }: { singleProduct: Product }) {
  const [quantity, setQuantity] = useState(1);

  const whole = Math.floor(singleProduct.price);
  const fraction = (singleProduct.price % 1).toFixed(2).slice(1);

  const quantityOptions = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <main className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <nav className="max-w-[1500px] mx-auto px-4 pt-3 pb-1 flex items-center flex-wrap gap-1 text-xs text-[#565959]">
        <Link href="/" className="hover:text-[#c45500] hover:underline">
          Home
        </Link>
        <FiChevronRight className="text-[10px]" />
        <Link
          href={`/search/${encodeURIComponent(singleProduct.category)}`}
          className="hover:text-[#c45500] hover:underline capitalize"
        >
          {singleProduct.category}
        </Link>
        <FiChevronRight className="text-[10px]" />
        <span className="text-[#0f1111] line-clamp-1">
          {singleProduct.title}
        </span>
      </nav>

      <div className="max-w-[1500px] mx-auto px-4 py-4 grid grid-cols-12 gap-6 max-lg:grid-cols-1">
        {/* Image */}
        <div className="col-span-5 max-lg:col-span-1 flex gap-3">
          <div className="flex flex-col gap-2 max-lg:hidden">
            {[0, 1, 2, 3].map((thumb) => (
              <button
                key={thumb}
                className={`w-11 h-11 border rounded-md flex items-center justify-center overflow-hidden bg-white ${
                  thumb === 0
                    ? "border-[#007185] shadow-[0_0_0_2px_#c8f3fa]"
                    : "border-gray-300 hover:border-[#007185]"
                }`}
              >
                <Image
                  src={singleProduct.image}
                  alt={`${singleProduct.title} thumbnail ${thumb + 1}`}
                  width={40}
                  height={40}
                  className="w-9 h-9 object-contain"
                />
              </button>
            ))}
          </div>

          <div className="flex-1 sticky top-4 self-start">
            <div className="border border-gray-200 rounded-lg bg-white flex items-center justify-center p-6 aspect-square group">
              <Image
                src={singleProduct.image}
                alt={singleProduct.title}
                width={500}
                height={500}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </div>
        </div>

        {/* Product info */}
        <div className="col-span-4 max-lg:col-span-1">
          <h1 className="text-2xl font-medium leading-snug text-[#0f1111]">
            {singleProduct.title}
          </h1>

          <Link
            href={`/search/${encodeURIComponent(singleProduct.category)}`}
            className="inline-block mt-2 text-sm text-[#007185] hover:text-[#c45500] hover:underline capitalize"
          >
            Visit the {singleProduct.category} store
          </Link>

          <div className="flex items-center gap-2 mt-2 pb-3 border-b border-gray-200">
            <Rating rating={singleProduct.rating_rate} />
            <span className="text-sm text-[#007185] hover:text-[#c45500] cursor-pointer">
              {singleProduct.rating_count.toLocaleString()} ratings
            </span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-start text-[#0f1111]">
            <span className="text-sm mt-2 font-semibold">$</span>
            <span className="text-3xl font-semibold">{whole}</span>
            <span className="text-sm font-semibold mt-2">{fraction}</span>
          </div>
          <p className="text-xs text-[#565959] mt-1">Inclusive of all taxes</p>

          <div className="mt-4">
            <span className="inline-block text-xs bg-gray-100 text-[#565959] px-2.5 py-1 rounded-full capitalize">
              {singleProduct.category}
            </span>
          </div>

          {/* About */}
          <div className="mt-5">
            <h2 className="text-base font-bold text-[#0f1111] mb-2">
              About this item
            </h2>
            <p className="text-sm text-[#0f1111] leading-6">
              {singleProduct.description}
            </p>
          </div>
        </div>

        {/* Buy box */}
        <div className="col-span-3 max-lg:col-span-1 max-lg:max-w-md">
          <div className="border border-gray-300 rounded-lg p-4 sticky top-4">
            <div className="flex items-start text-[#0f1111]">
              <span className="text-sm mt-1 font-semibold">$</span>
              <span className="text-2xl font-semibold">{whole}</span>
              <span className="text-sm font-semibold mt-1">{fraction}</span>
            </div>

            <p className="mt-1 text-sm text-[#007600] flex items-center gap-1">
              <FiTruck className="text-base" /> Free delivery
            </p>

            <div className="mt-2 flex items-start gap-1 text-sm text-[#0f1111]">
              <IoLocationOutline className="mt-0.5 shrink-0 text-[#0f1111]" />
              <span>
                Deliver to Rahul Shrestha -{" "}
                <span className="text-[#007185] font-medium">
                  Budhanilkantha-10, Kapan
                </span>
              </span>
            </div>

            <p className="mt-3 text-lg font-medium text-[#007600]">In Stock</p>

            <div className="mt-3">
              <label htmlFor="quantity" className="text-sm text-[#0f1111] mr-2">
                Quantity:
              </label>
              <select
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="border border-gray-300 rounded-md px-2 py-1 text-sm bg-gray-50 outline-none focus:border-[#007185] cursor-pointer"
              >
                {quantityOptions.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            <button className="w-full mt-4 bg-[#ffd814] hover:bg-[#f7ca00] text-[#0f1111] text-sm font-medium py-2 rounded-full transition-colors cursor-pointer flex items-center justify-center gap-2">
              <LuShoppingCart size={16} />
              Add to Cart
            </button>

            <button className="w-full mt-2 bg-[#ffa41c] hover:bg-[#f08804] text-[#0f1111] text-sm font-medium py-2 rounded-full transition-colors cursor-pointer">
              Buy Now
            </button>

            <div className="mt-4 space-y-2 text-xs text-[#565959]">
              <div className="flex items-center gap-2">
                <FiShield className="text-[#007185]" />
                <span>Secure transaction</span>
              </div>
              <div className="flex items-center gap-2">
                <FiRotateCcw className="text-[#007185]" />
                <span>30-day returnable</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default SingleProduct;
