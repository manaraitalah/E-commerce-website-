"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";

interface SmartPhoneCardProps {
  title: string;
  discount: number;
  discountPercentage: number;
  realPrice: number;
  savePrice: number;
  image: StaticImageData;
}

const SmartPhoneCard: React.FC<SmartPhoneCardProps> = ({
  title,
  discount,
  discountPercentage,
  realPrice,
  savePrice,
  image,
}) => {
  return (
    <div className="flex flex-col bg-mainBackground relative rounded-2xl w-60 border border-border">
      {/* Image + Discount Badge */}
      <div className="flex justify-center w-full bg-cardBackGround rounded-t-2xl py-6 relative">
        <Image
          src={image}
          alt={title}
          width={300}
          height={400}
          className="h-[170px] w-auto object-contain"
        />
        <div className="flex flex-col absolute top-0 right-0 bg-primaryBackGround px-3 py-1 rounded-tr-2xl rounded-bl-2xl text-sm font-semibold">
          <span>{discountPercentage}% OFF</span>
        </div>
      </div>

      {/* Title + Prices */}
      <div className="flex flex-col gap-1 items-start border-b px-4 pt-2">
        <h2 className="text-heading font-semibold">{title}</h2>
        <div className="text-heading font-medium">
          <span className="font-semibold">{discount.toLocaleString()}</span>{" "}
          <span className="line-through">{realPrice.toLocaleString()}</span>
        </div>
      </div>

      {/* Save Section */}
      <div className="px-3 py-2">
        <p className="text-green">Save - ${savePrice.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default SmartPhoneCard;
