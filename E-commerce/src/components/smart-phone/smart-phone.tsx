"use client";
import React from "react";
import BasicHeader from "../generic-components/basic-header";
import SmartPhoneCard from "../generic-components/smart-phone-card";
import Galaxy from "@/assets/images/galaxy.png";
import GalaxyM13 from "@/assets/images/galaxy-m13.png";
import GalaxyM33 from "@/assets/images/galaxym33.png";
import Ultra from "@/assets/images/galaxy-s22-ultra.png";
import GalaxyM53 from "@/assets/images/m53.png";

const SmartPhone = () => {
  const onClickView = () => {
    console.log("object");
  };
  const smartphones = [
    {
      title: "Galaxy S22 Ultra",
      discount: 742999,
      discountPercentage: 59,
      realPrice: 322999,
      savePrice: 45000,
      image: Galaxy,
    },
    {
      title: "Galaxy MT",
      discount: 742999,
      discountPercentage: 59,
      realPrice: 322999,
      savePrice: 45000,
      image: GalaxyM13,
    },
    {
      title: "Galaxy M33",
      discount: 742999,
      discountPercentage: 59,
      realPrice: 322999,
      savePrice: 45000,
      image: GalaxyM33,
    },
    {
      title: "Galaxy Ultra",
      discount: 742999,
      discountPercentage: 59,
      realPrice: 322999,
      savePrice: 45000,
      image: Ultra,
    },
    {
      title: "Galaxy M53",
      discount: 742999,
      discountPercentage: 59,
      realPrice: 322999,
      savePrice: 45000,
      image: GalaxyM53,
    },
  ];
  return (
    <div className="flex flex-col gap-5 mb-20 px-20">
      <BasicHeader
        text="Grab the best deal on"
        subText=" Smartphones"
        onClickViewAll={onClickView}
      />
      <div className=" flex justify-between w-full">
        {smartphones.map((phone, index) => (
          <SmartPhoneCard
            key={index}
            title={phone.title}
            discount={phone.discount}
            discountPercentage={phone.discountPercentage}
            realPrice={phone.realPrice}
            savePrice={phone.savePrice}
            image={phone.image}
          />
        ))}
      </div>
    </div>
  );
};

export default SmartPhone;
