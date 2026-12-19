"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Box,
  Circle,
  Palette,
  ShieldCheck,
  Truck,
  Printer,
  Factory,
  CheckCircle2,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";
import EnquiryBulkForm from "./EnquiryBulkForm";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import NewForm from "./NewForm";

// ================= PRODUCT DATA =================

const products = [
  {
    id: 1,
    name: "660 Ltr Bio Waste Bin",
    capacity: "660L",
    image: "/product/1100L Pedal Garbage Bins/1.webp",
    badge: "Best Seller",
    moq: 10,
    applications: ["Hospital", "Municipality", "Society"],
    features: [
      {
        icon: Box,
        text: "HDPE material",
      },
      {
        icon: Circle,
        text: "4 wheels with lid",
      },
      {
        icon: Palette,
        text: "Green, blue, red, yellow",
      },
      {
        icon: ShieldCheck,
        text: "UV stabilised",
      },
    ],
  },
  {
    id: 2,
    name: "1100 Ltr Bio Waste Bin",
    capacity: "1100L",
    image: "/product/1100L PP Wheeled Bio Bin/1.webp",
    badge: "",
    moq: 5,
    applications: ["Hospital", "Industrial", "Municipality"],
    features: [
      {
        icon: Box,
        text: "HDPE material",
      },
      {
        icon: Circle,
        text: "4 wheels with lid",
      },
      {
        icon: Palette,
        text: "Green, blue, red, yellow",
      },
      {
        icon: ShieldCheck,
        text: "UV stabilised",
      },
    ],
  },
];

// ================= BOTTOM BENEFITS =================

const benefits = [
  {
    icon: Truck,
    title: "Delivery Across India",
  },
  {
    icon: Printer,
    title: "Custom Colour & Logo Printing",
  },
  {
    icon: Factory,
    title: "Direct Factory Price",
  },
];

// ================= ANIMATION =================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

// ================= PRODUCT CARD =================

const ProductCard = ({
  product,
  index,
  onQuoteClick,
  whatsappNumber,
}) => {
  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in ${product.name}. Please share bulk pricing and delivery details for a minimum quantity of ${product.moq} units.`
  );

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-[#dce7df] bg-white shadow-sm transition-all duration-500 hover:shadow-xl"
    >
      {/* ================= PRODUCT IMAGE ================= */}

      <div  onClick={() => onQuoteClick(product)} className="relative flex h-[240px] items-center justify-center overflow-hidden bg-[#edf3ee] sm:h-[300px] lg:h-[340px]">

        {/* Background Circle */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[35px] border-white/50 sm:h-[280px] sm:w-[280px]" />

        {/* Best Seller Badge */}
        {product.badge && (
          <div className="absolute left-4 top-4 z-20 flex items-center gap-1.5 rounded-full border border-[#d3e7d9] bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#176b43] sm:left-6 sm:top-6">
            <CheckCircle2 size={13} />

            {product.badge}
          </div>
        )}

        {/* Capacity Badge */}
        <div className="absolute right-4 top-4 z-20 rounded-lg bg-[#104f38] px-3 py-2 text-sm font-black text-white sm:right-6 sm:top-6">
          {product.capacity}
        </div>

        {/* Background Capacity Text */}
        <span className="pointer-events-none absolute bottom-0 left-15 md:left-30 -translate-x-1/2 select-none text-[40px] font-black leading-none tracking-tighter text-[#104f38]/15 sm:text-[100px]">
          {product.capacity}
        </span>

        {/* Product Image */}
        <div className="relative z-10 h-[105%] w-[85%]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-contain transition-transform duration-700 group-hover:scale-105"
          />
        </div>

      </div>

      {/* ================= PRODUCT CONTENT ================= */}

      <div  className="relative flex flex-1 flex-col overflow-hidden bg-[#104f38] p-5 text-white sm:p-7">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full border-[30px] border-white/5" />

        <div className="relative z-10 flex flex-1 flex-col">

          {/* Product Heading */}
          <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            {product.name}
          </h3>

          {/* Product Features */}
          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-5">
            {product.features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.text}
                  className="flex items-start gap-2"
                >
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-[#a5e6b8]"
                  />

                  <span className="text-xs leading-5 text-white/90 sm:text-sm">
                    {feature.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Application Tags */}
          {/* <div className="mt-5 flex flex-wrap gap-2">
            {product.applications.map((application) => (
              <span
                key={application}
                className="rounded-full border border-white/25 bg-white/5 px-3 py-1 text-[11px] font-medium text-white sm:text-xs"
              >
                {application}
              </span>
            ))}
          </div> */}

          {/* ================= MOQ & BUTTONS ================= */}

          <div className="mt-auto pt-2">

            <div className="border-t border-white/15 pt-5">

              {/* MOQ Badge */}
              <div className="mb-4 flex items-center justify-between gap-3">

                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/60 sm:text-xs">
                  Minimum Order Quantity
                </span>

                <span className="shrink-0 rounded-full border border-[#a5e6b8]/40 bg-[#a5e6b8]/10 px-3 py-1.5 text-xs font-extrabold text-[#b9f5cc]">
                  MOQ: {product.moq} UNITS
                </span>

              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3">

                {/* Get Bulk Quote */}
                <button
                  type="button"
                  onClick={() => onQuoteClick(product)}
                  className="group/quote flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-3.5 text-xs font-extrabold text-[#104f38] transition-all duration-300 hover:bg-[#d7f4df] sm:text-sm"
                >
                  Get Bulk Quote

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 transition-transform duration-300 group-hover/quote:-translate-y-0.5 group-hover/quote:translate-x-0.5"
                  />
                </button>

                {/* WhatsApp Button */}
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-3.5 text-xs font-extrabold text-[#073b24] transition-all duration-300 hover:bg-[#1fba59] sm:text-sm"
                >
                  <FaWhatsapp
                    size={19}
                    className="shrink-0"
                  />

                  WhatsApp Now
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
};

// ================= MAIN COMPONENT =================

export default function BioWasteBins({
  onQuoteClick,
  whatsappNumber = "918810422935",
}) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const handleQuoteClick = (product) => {
    if (onQuoteClick) {
      onQuoteClick(product);
    }

    setIsEnquiryOpen(true);
  };

  return (
    <>
    <section
      id="bio-waste-bins"
      className="relative overflow-hidden bg-[#f4f7f4] pt-8 pb-4 sm:py-14 lg:py-16"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border-[50px] border-[#e9f0ea]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full border-[40px] border-[#e9f0ea]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">

        {/* ================= SECTION HEADER ================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-col justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">

            {/* Section Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#104f38]/15 bg-white px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#25a45e]" />

              <span className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#104f38] sm:text-[10px]">
                Industrial Waste Management
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-4 text-3xl font-black leading-[1.15] tracking-tight text-[#163d2d] sm:text-4xl lg:text-[44px]">
              Heavy Duty Wheeled Bio Waste Bins{" "}
              <span className="text-[#23854f]">
                (660L & 1100L)
              </span>
            </h2>

            <div className="mt-4 h-1 w-20 rounded-full bg-[#25a45e]" />

          </div>

          {/* Section Description */}
          <p className="max-w-sm text-sm leading-6 text-[#64736a] sm:text-base">
            For hospitals, municipal corporations and large
            facilities.
          </p>

        </motion.div>

        {/* ================= MOBILE SLIDER ================= */}

        <div className="min-w-0 md:hidden">

          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            slidesPerGroup={1}
            spaceBetween={16}
            speed={650}
            grabCursor={true}
            rewind={true}
            watchOverflow={true}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            className="!pb-9 [&_.swiper-wrapper]:items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide]:flex [&_.swiper-pagination]:!bottom-0 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!rounded-full [&_.swiper-pagination-bullet]:!bg-[#104f38] [&_.swiper-pagination-bullet]:!opacity-25 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300 [&_.swiper-pagination-bullet-active]:!w-7 [&_.swiper-pagination-bullet-active]:!bg-[#25a45e] [&_.swiper-pagination-bullet-active]:!opacity-100"
          >
            {products.map((product, index) => (
              <SwiperSlide key={product.id}>
                <ProductCard
                  product={product}
                  index={index}
                  onQuoteClick={handleQuoteClick}
                  whatsappNumber={whatsappNumber}
                />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>

        {/* ================= DESKTOP GRID ================= */}

        <div className="hidden grid-cols-2 gap-5 md:grid lg:gap-7">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onQuoteClick={handleQuoteClick}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>

        {/* ================= BOTTOM BENEFITS ================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-5 hidden md:grid  grid-cols-1 gap-2 border-t border-[#104f38]/10 pt-2 sm:mt-8 sm:grid-cols-3 sm:gap-5 sm:pt-7"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group flex items-center gap-3 rounded-xl border border-[#dce7df] bg-white p-2 transition-all duration-300 hover:border-[#25a45e] sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#104f38]/5 text-[#23854f] transition-all duration-300 group-hover:bg-[#104f38] group-hover:text-white sm:h-12 sm:w-12">
                  <Icon
                    size={22}
                    strokeWidth={1.7}
                  />
                </div>

                <span className="text-xs font-bold text-[#163d2d] sm:text-sm">
                  {benefit.title}
                </span>
              </div>
            );
          })}
        </motion.div>

      </div>
      <EnquiryBulkForm
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </section>
    <NewForm/>
    </>
  );
}