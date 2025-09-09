import Align from "@/assets/icons/align";
import Cart from "@/assets/icons/cart";
import DottedAlign from "@/assets/icons/dotted-align";
import Person from "@/assets/icons/person";
import React from "react";
import { CiSearch } from "react-icons/ci";
import IconText from "../generic-components/icon-text";

const Header = () => {
  return (
    <header className="flex justify-between py-4 border-b px-20">
      {/* Logo */}
      <div className="flex gap-2 items-center">
        <div className="flex justify-center items-center w-12 h-12 bg-lightBabyBlue rounded-lg">
          <Align />
        </div>
        <h1 className="text-primaryColor text-2xl font-bold">MegaMart</h1>
      </div>

      {/* Search */}
      <form
        role="search"
        className="flex items-center gap-4 bg-lightBabyBlue p-4 h-12 w-full max-w-lg rounded-lg"
      >
        <CiSearch className="text-primaryColor w-6 h-6" />

        <label htmlFor="search" className="sr-only">
          Search products
        </label>
        <input
          id="search"
          type="text"
          aria-label="Search products"
          className="bg-transparent flex-1 focus:outline-none focus:ring-0 text-text"
          placeholder="Search essentials, groceries and more..."
        />

        <DottedAlign />
      </form>

      {/* Actions */}
      <div className="flex gap-4 items-center">
        <IconText icon={<Person />} label="Sign Up / Sign In" />
        <div className="border h-7"></div>
        <IconText icon={<Cart />} label="Cart" />
      </div>
    </header>
  );
};

export default Header;
