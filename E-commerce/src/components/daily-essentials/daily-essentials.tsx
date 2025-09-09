"use client";

import React from "react";
import BasicHeader from "../generic-components/basic-header";
import DailyEssentialsCard from "../generic-components/daily-essentials-card";
import DailyEssentialsPhoto from "@/assets/images/daily-essentials.png";
import fruits from "@/assets/images/fruits.png";
import vegetables from "@/assets/images/vegetables.png";
import strawberry from "@/assets/images/strawberry.png";
import Mango from "@/assets/images/mango.png";
import cherry from "@/assets/images/cherry-fruit.png";

const DailyEssentials = () => {
  const items = [
    { title: "Daily Essentials", image: DailyEssentialsPhoto, discount: 50 },
    { title: "Fruits", image: fruits, discount: 50 },
    { title: "Vegetables", image: vegetables, discount: 50 },
    { title: "Strawberry", image: strawberry, discount: 50 },
    { title: "Mango", image: Mango, discount: 50 },
    { title: "Cherry", image: cherry, discount: 50 },
  ];
  const onClickView = () => {
    console.log("object");
  };
  return (
    <div className="flex flex-col gap-5 mb-28 px-20">
      <BasicHeader
        text="Daily"
        subText="Essentials"
        onClickViewAll={onClickView}
      />
      <div className=" flex justify-between">
        {items.map((item, index) => (
          <DailyEssentialsCard
            key={index}
            title={item.title}
            image={item.image}
            discount={item.discount}
          />
        ))}{" "}
      </div>
    </div>
  );
};

export default DailyEssentials;
