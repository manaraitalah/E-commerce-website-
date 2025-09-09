"use client";

import React from "react";
import BasicHeader from "../generic-components/basic-header";
import TopCardCategories from "../generic-components/top-card-categories";
import watch from "@/assets/images/watch.png";

import Galaxy from "@/assets/images/galaxy.png";
import cosmetics from "@/assets/images/cosmetics.png";
import electronics from "@/assets/images/electronics.png";
import furniture from "@/assets/images/furniture.png";
import decor from "@/assets/images/decor.png";
import accessories from "@/assets/images/accessories.png";

const TopCategories = () => {
  const categories = [
    { image: Galaxy, title: "Mobile" },
    { image: watch, title: "Watch" },
    { image: cosmetics, title: "Cosmetics" },
    { image: electronics, title: "Electronics" },
    { image: furniture, title: "Furniture" },
    { image: decor, title: "Decor" },
    { image: accessories, title: "Accessories" },
  ];
  const onClickView = () => {
    console.log("object");
  };
  return (
    <div className="flex flex-col gap-5 mb-20 px-20">
      <BasicHeader
        text="Shop From "
        subText=" Top Categories"
        onClickViewAll={onClickView}
      />
      <div className=" flex justify-between">
        {categories.map((category, index) => (
          <TopCardCategories key={index} {...category} />
        ))}
      </div>
    </div>
  );
};

export default TopCategories;
