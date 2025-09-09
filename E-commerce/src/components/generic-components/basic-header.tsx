"use client";
import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const BasicHeader = ({
  text,
  subText,
  onClickViewAll,
}: {
  text: string;
  subText: string;
  onClickViewAll: () => void;
}) => {
  return (
    <div className=" flex justify-between border-b">
      <p className=" text-text text-xl font-bold border-primaryBorderColor border-b-4 pb-3">
        {text} <span className=" text-primaryColor">{subText}</span>
      </p>
      <button
        onClick={() => onClickViewAll()}
        className="flex gap-2 items-center justify-center text-heading"
      >
        View All <IoIosArrowForward className=" text-primaryColor" />
      </button>
    </div>
  );
};

export default BasicHeader;
