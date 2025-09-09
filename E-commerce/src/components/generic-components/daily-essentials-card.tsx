import React from "react";
import Image, { StaticImageData } from "next/image";

interface DailyEssentialsCardProps {
  image: StaticImageData;
  title: string;
  discount: number;
  alt?: string;
}

const DailyEssentialsCard: React.FC<DailyEssentialsCardProps> = ({
  image,
  title,
  discount,
  alt,
}) => {
  return (
    <div className="flex flex-col gap-2 items-center">
      <div className="flex items-center justify-center bg-cardBackGround relative rounded-lg w-48 h-40">
        <Image
          src={image}
          alt={alt || title}
          width={200}
          height={200}
          className="h-24 w-auto object-contain"
        />
      </div>
      <div className="flex flex-col gap-1 items-center">
        <p className="text-text text-base">{title}</p>
        <p className="font-bold text-heading">Up to {discount}% OFF</p>
      </div>
    </div>
  );
};

export default DailyEssentialsCard;
