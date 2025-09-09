import React from "react";
import { BiLogoWhatsapp } from "react-icons/bi";
import { FiPhoneCall } from "react-icons/fi";
import AppStore from "@/assets/images/app-store.png";
import GooglePlay from "@/assets/images/google play.png";
import Image from "next/image";
import FooterColumn from "../generic-components/footer-column";

const Footer = () => {
  return (
    <footer className="bg-primaryBackGround flex flex-col px-28 py-11">
      {/* Top Section */}
      <div className="flex justify-between">
        {/* Brand + Contact */}
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl font-bold">MegaMarts</h1>
          <p className="text-lg font-medium">Contact us</p>

          <div className="flex gap-2 items-start">
            <BiLogoWhatsapp className="w-6 h-6" />
            <div className="text-sm flex flex-col gap-1">
              <p>WhatsApp</p>
              <p>+1 202-918-2132</p>
            </div>
          </div>

          <div className="flex gap-2 items-start">
            <FiPhoneCall className="w-6 h-6" />
            <div className="text-sm flex flex-col gap-1">
              <p>Call Us</p>
              <p>+1 202-918-2132</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-bold">Download App</p>
            <div className="flex gap-4">
              <Image
                src={AppStore}
                alt="Download on the App Store"
                width={200}
                height={200}
                className="h-[50px] w-auto object-contain"
              />
              <Image
                src={GooglePlay}
                alt="Get it on Google Play"
                width={200}
                height={200}
                className="h-[50px] w-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Columns */}
        <FooterColumn
          title="Most Popular Categories"
          items={[
            "Staples",
            "Beverages",
            "Personal Care",
            "Home Care",
            "Baby Care",
            "Vegetables & Fruits",
            "Snacks & Foods",
            "Dairy & Bakery",
          ]}
        />
        <FooterColumn
          title="Customer Services"
          items={[
            "About Us",
            "Terms & Conditions",
            "FAQ",
            "Privacy Policy",
            "E-waste Policy",
            "Cancellation & Return Policy",
          ]}
        />
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-8 border-t border-white/30 pt-4 text-sm">
        © {new Date().getFullYear()} All rights reserved. Reliance Retail Ltd.
      </div>
    </footer>
  );
};

export default Footer;
