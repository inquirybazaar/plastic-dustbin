"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import { SiWhatsapp } from "react-icons/si";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { useState } from "react";
import EnquiryBulkForm from "./EnquiryBulkForm";
import { categories } from "@/Data";

const bioMedicalCategory = categories.find(
  (category) => category.id === "bio-medical-waste-bin"
);
const excludedProductIds = new Set([
  "660-lit-bio-waste-bin",
  "1100l-lit-bio-waste-bin",
]);
const products = bioMedicalCategory.products
  .filter((product) => !excludedProductIds.has(product.id))
  .map((product) => ({
    id: product.id,
    title: product.name.trim(),
    desc: product.excerpt,
    image: product.image[0].src,
  }));
const products2 = [...products].reverse();

export default function ProductsSection() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <section className="bg-white py-6 md:py-14 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <p className="text-orange-500 text-sm tracking-widest mb-3">
          — BIO MEDICAL WASTE MANAGEMENT PRODUCTS
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 md:mb-10 leading-tight">
          Safer biomedical waste solutions. <br /> Supplied at scale.
        </h2>

        {/* ✅ DESKTOP GRID */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {products.map((item) => (
            <Card
              key={item.id}
              item={item}
              onOpenEnquiry={() => setIsEnquiryOpen(true)}
            />
          ))}
          <div className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0F5D3F] p-7 text-white shadow-lg">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[24px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full border-[24px] border-white/10" />

            <div className="relative">
              <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                Bulk &amp; institutional orders
              </span>
              <h3 className="mt-8 text-3xl font-bold leading-tight">
                Need bio medical bins in bulk?
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/80">
                Tell us your bin size and quantity. Our team will help you find
                the right solution and provide a factory-direct quote.
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/15 pt-5">
                <li className="flex items-start gap-3 text-sm text-white/90">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#a5e6b8]"
                  />
                  Bulk supply for hospitals and healthcare facilities
                </li>
                <li className="flex items-start gap-3 text-sm text-white/90">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#a5e6b8]"
                  />
                  Multiple capacities and colour options
                </li>
                <li className="flex items-start gap-3 text-sm text-white/90">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#a5e6b8]"
                  />
                  Custom requirements and factory-direct pricing
                </li>
              </ul>
            </div>

            <div className="relative mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setIsEnquiryOpen(true)}
                className="flex items-center justify-between rounded-full bg-white px-5 py-3.5 text-sm font-bold text-[#0F5D3F] transition hover:bg-[#e6f4ea]"
              >
                Get a bulk quote <ArrowRight size={18} />
              </button>
              <a
                href="tel:+919810057441"
                className="flex items-center justify-center gap-2 rounded-full border border-white/50 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={17} /> Call +91 98100 57441
              </a>
            </div>
          </div>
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
                <Card
                  item={item}
                  onOpenEnquiry={() => setIsEnquiryOpen(true)}
                />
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
                <Card
                  item={item}
                  onOpenEnquiry={() => setIsEnquiryOpen(true)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <EnquiryBulkForm
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </section>
  );
}

/* 🔹 Reusable Card */
function Card({ item, onOpenEnquiry }) {
  return (
    <div
      onClick={onOpenEnquiry}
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

        <p className="hidden! md:block line-clamp-2! text-sm text-white mb-3 md:mb-4">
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
  );
}
