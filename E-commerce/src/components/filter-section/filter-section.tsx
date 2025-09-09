import React from "react";
import FilteredOptions from "../generic-components/filtered-options";

const FilterSection = () => {
  const filterOptions = [
    {
      isSelected: true,
      label: "Groceries",
    },

    {
      isSelected: false,
      label: "Premium Fruits",
    },

    {
      isSelected: false,
      label: "Home & kitchen ",
    },
    {
      isSelected: false,
      label: "Fashion ",
    },
    {
      isSelected: false,
      label: "Electronics ",
    },
    {
      isSelected: false,
      label: "Beauty",
    },
    {
      isSelected: false,
      label: "Home Improvement",
    },
    {
      isSelected: false,
      label: "Sports, Toys & Luggage ",
    },
  ];
  return (
    <div className=" flex gap-4 justify-center py-6 border-b px-20">
      {filterOptions.map((item, index) => (
        <FilteredOptions
          key={index}
          isSelected={item.isSelected}
          label={item.label}
        />
      ))}
    </div>
  );
};

export default FilterSection;
