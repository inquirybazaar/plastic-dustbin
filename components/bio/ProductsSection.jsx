"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import { SiWhatsapp } from "react-icons/si";
import { useState } from "react";
import EnquiryBulkForm from "./EnquiryBulkForm";
import { categories } from "@/Data";

const bioMedicalCategory = categories.find(
  (category) => category.id === "bio-medical-waste-bin"
);
const products = bioMedicalCategory.products.map((product) => ({
  id: product.id,
  title: product.name.trim(),
  desc: product.excerpt,
  image: product.image[0].src,
}));
const products2 = [...products].reverse();

export default function ProductsSection() {
  return (
    <section className="bg-white py-6 md:py-14 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <p className="text-orange-500 text-sm tracking-widest mb-3">
          — BIO MEDICAL WASTE MANAGEMENT PRODUCTS
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-10 leading-tight">
          Safer biomedical waste solutions. <br /> Supplied at scale.
        </h2>

        {/* ✅ DESKTOP GRID */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {products.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>

        {/* ✅ MOBILE SLIDER */}
        <div className="md:hidden">
          <Swiper
            slidesPerView={2}
            spaceBetween={12}
            loop={true}
            modules={[Autoplay]}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
          >
            {products.map((item) => (
              <SwiperSlide key={item.id}>
                <Card item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
          <Swiper
            slidesPerView={2}
            spaceBetween={12}
            loop={true}
            modules={[Autoplay]}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            className="mt-5"
          >
            {products2.map((item) => (
              <SwiperSlide key={item.id}>
                <Card item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

/* 🔹 Reusable Card */
function Card({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="bg-[#0F5D3F] rounded-2xl overflow-hidden border h-full"
      >
        {/* Image */}
        <div className="relative w-full h-40 md:h-94 bg-white">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover p-3 md:p-4"
          />
        </div>

        {/* Content */}
        <div className="p-4 md:p-5   text-white bg-[#0F5D3F]">
          <div className="">
            <h3 className="font-semibold  text-sm md:text-lg mb-2 md:mb-2">
              {item.title}
            </h3>

        <p className="hidden md:block line-clamp-2! text-sm text-white mb-3 md:mb-4">
  {item.desc}
</p>
          </div>

          <div className=" flex flex-col mt-auto lg:flex-row gap-3">
            <span className="inline-block text-[10px] text-center md:text-sm font-bold border px-2 py-1 md:px-3 md:py-1 rounded-full">
              MIN. ORDER: 100 UNITS
            </span>
            <a
  href="https://wa.me/918810422935"
  target="_blank"
  rel="noopener noreferrer"
   onClick={(e) => e.stopPropagation()}
  className="flex bg-green-500 justify-evenly md:justify-between items-center md:gap-2 text-[10px] md:text-sm font-bold border px-2 py-1 md:px-3 md:py-1 rounded-full"
>
  WhatsApp Now <SiWhatsapp size={18} />
</a>
          </div>
        </div>
      </div>
      <EnquiryBulkForm isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
