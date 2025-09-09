import React from "react";
import { IoIosArrowDown } from "react-icons/io";

const FilteredOptions = ({
  isSelected,
  label,
}: {
  isSelected: boolean;
  label: string;
}) => {
  return (
    <div
      className={`${
        isSelected ? "bg-primaryColor" : "bg-lightBabyBlue text-black "
      } flex justify-center items-center gap-3 rounded-full h-10 w-fit px-5 text-sm font-medium `}
    >
      {label}
      <IoIosArrowDown
        className={`${isSelected ? " " : "text-primaryColor"}  w-5 h-5`}
      />
    </div>
  );
};

export default FilteredOptions;
