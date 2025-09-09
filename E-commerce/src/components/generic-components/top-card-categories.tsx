import Image, { StaticImageData } from "next/image";
import React from "react";

interface TopCardCategoriesProps {
  image: StaticImageData;
  title: string;
  alt?: string;
}

const TopCardCategories: React.FC<TopCardCategoriesProps> = ({
  image,
  title,
  alt,
}) => {
  return (
    <div className="flex flex-col gap-3 items-center">
      <div className="flex items-center justify-center bg-cardBackGround relative rounded-full w-28 h-28 border border-border">
        <Image
          src={image}
          alt={alt || title}
          width={200}
          height={200}
          className="h-[80px] w-auto object-contain"
        />
      </div>
      <p className="text-text text-base">{title}</p>
    </div>
  );
};

export default TopCardCategories;
