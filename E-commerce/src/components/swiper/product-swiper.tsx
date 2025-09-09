"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRef } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Watch from "@/assets/images/watch.png";
import RoundedCircle from "@/assets/images/rounded-circle";
import Image from "next/image";

const ProductSwiper = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const slides = [
    {
      id: 1,
      title: "Best Deal Online on smart watches",
      highlight: "SMART WEARABLE.",
      subtitle: "UP TO 80% OFF",
      img: Watch,
    },
  ];

  return (
    <div className="relative py-10  h-[400px] mb-10 px-20">
      {/* Custom Prev Button */}
      <button
        ref={prevRef}
        className="absolute -left-8 top-1/2 -translate-y-1/2 z-10 
             bg-lightBabyBlue rounded-full w-16 h-16 flex items-center justify-center 
             shadow hover:bg-gray-100 
             outline outline-8 outline-white border-none"
      >
        <IoIosArrowBack className="w-6 h-6 text-primaryColor" />
      </button>

      {/* Custom Next Button */}

      <button
        ref={nextRef}
        className="absolute -right-8 top-1/2 -translate-y-1/2 z-10
             bg-lightBabyBlue rounded-full w-16 h-16 flex items-center justify-center 
             shadow hover:bg-gray-100 
             outline outline-8 outline-white border-none"
      >
        <IoIosArrowForward className="w-6 h-6 text-primaryColor" />
      </button>

      <Swiper
        modules={[Navigation, Pagination]}
        pagination={{ clickable: true }}
        loop
        onInit={(swiper) => {
          swiper.navigation.init();
          swiper.navigation.update();
        }}
        className="w-full h-full rounded-xl overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="flex items-center justify-between bg-darkBlue text-white pl-28 pr-8 h-full">
              <div className="flex flex-col gap-9">
                <p className="text-3xl font-medium">{slide.title}</p>
                <h2 className="text-7xl font-bold">{slide.highlight}</h2>
                <p className="text-3xl font-medium">{slide.subtitle}</p>
              </div>
              <div className=" relative ">
                <RoundedCircle />
                <div className=" absolute left-[20%] top-[10%]">
                  <Image
                    src={slide.img}
                    alt={slide.highlight}
                    width={300}
                    height={400}
                    className="h-[270px] object-contain w-auto"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductSwiper;
