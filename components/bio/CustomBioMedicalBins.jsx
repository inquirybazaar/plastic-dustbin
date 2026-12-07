"use client";

import React, { useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Send,
  Factory,
  UserRound,
  Package,
  CheckCircle2,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

export default function CustomBioMedicalBins({
  whatsappNumber = "918810422935",
  phoneNumber = "+919810057441",
  productImage = "/realimg.webp",
  productsLink = "/categories/bio-medical-waste-bin",
}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requirement: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));
  };

  // Product WhatsApp Enquiry
  const productMessage = encodeURIComponent(
    "Hello, I am interested in Customized Bio Medical Dustbins. Please share customization options and bulk pricing for a minimum order of 100 units."
  );

  const generalMessage = encodeURIComponent(
    "Hello, I am looking for bulk or customized bio medical waste bins. Please share your product details and factory pricing."
  );

  // Submit the enquiry, then open WhatsApp with its details.
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);


    let whatsappWindow;

    try {
     
      const websiteUrl = `${window.location.hostname}${window.location.pathname}`;
      const { data } = await axios.post("https://brandbnalo.com/api/form/add", {
        supplierToken: "6a2faa24c9554d0a6b20f87e",
        platform: websiteUrl || "Plastic Dustbin Manufacturer",
        platformEmail: "manishkumarstudent87@gmail.com",
        name: formData.name.trim(),
        phone: formData.phone,
        email: "NA",
        place: "NA",
        product: "Customized Bio Medical Dustbin",
        message: `Bin Size & Quantity: ${formData.requirement.trim()}`,
      });

      if (!data?.success) {
        whatsappWindow?.close();
        toast.error("Unable to submit your enquiry. Please try again.");
        return;
      }

      toast.success("Enquiry submitted successfully.");
     
      setFormData({ name: "", phone: "", requirement: "" });
    } catch (error) {
      whatsappWindow?.close();
      console.error("Failed to submit bio medical bin enquiry:", error);
      toast.error("Unable to submit your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="custom-bio-medical-bins"
      className="relative overflow-hidden bg-[#f4f7f4] py-6 sm:py-10 lg:py-12"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full border-[45px] border-[#e7efe8]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[0.85fr_1.85fr] lg:gap-5">

          {/* ================= LEFT PRODUCT CARD ================= */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dce7df] bg-white shadow-sm transition-all duration-500 hover:shadow-xl"
          >
            {/* Product Image */}
            <div className="relative flex h-[220px] items-center justify-center overflow-hidden bg-[#eaf1eb] sm:h-[260px] lg:h-[230px]">

              {/* Decorative Circle */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-[30px] border-white/60" />

              {/* Customizable Badge */}
              <div className="absolute left-4 top-4 z-20 flex items-center gap-1.5 rounded-full border border-[#104f38]/10 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#104f38]">
                <CheckCircle2 size={13} />
                Customizable
              </div>

              {/* Dustbin Image */}
              <div className="relative z-10 h-[105%] w-[85%]">
                <Image
                  src={productImage}
                  alt="Customized Bio Medical Dustbin"
                  fill
                  sizes="(max-width: 1023px) 100vw, 33vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>

            </div>

            {/* Product Details */}
            <div className="relative flex flex-1 flex-col overflow-hidden bg-[#104f38] p-5 text-white">

              <div className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full border-[25px] border-white/5" />

              <div className="relative z-10">

                <h3 className="text-xl font-extrabold leading-tight">
                  Customized Bio Medical Dustbin
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/80">
                  Customized dustbins designed for hospitals,
                  clinics and laboratories.
                </p>

                {/* Minimum Order */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-3 py-1.5">
                  <Package size={14} className="text-[#a5e6b8]" />

                  <span className="text-[11px] font-bold uppercase tracking-wide">
                    Min. Order: 100 Units
                  </span>
                </div>

                {/* WhatsApp Button */}
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${productMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#073b24] transition-all duration-300 hover:bg-white"
                >
                  <FaWhatsapp size={19} />

                  WhatsApp Now

                  <ArrowUpRight size={16} />
                </a>

              </div>
            </div>
          </motion.div>

          {/* ================= RIGHT ENQUIRY SECTION ================= */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden md:block relative  flex-col justify-center overflow-hidden rounded-[24px] bg-[#104f38] p-5 text-white sm:p-8 lg:p-10"
          >
            {/* Background Decorations */}
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border-[35px] border-white/5" />

            <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full border-[35px] border-white/5" />

            <div className="relative z-10">

              {/* Section Label */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                <Factory
                  size={15}
                  className="text-[#a5e6b8]"
                />

                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#b9f5cc] sm:text-[10px]">
                  Bulk & Custom Requirements
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-4 max-w-2xl text-2xl font-extrabold leading-[1.2] tracking-tight sm:text-3xl lg:text-[36px]">
                Need bulk or custom bio medical waste bins?
              </h2>

              {/* Description */}
              <p className="mt-3 text-sm leading-6 text-white/80 sm:text-base">
                Share your requirement and get the best factory price.
              </p>

              {/* ================= ENQUIRY FORM ================= */}

              <form
                onSubmit={handleSubmit}
                className="mt-6 sm:mt-7"
              >
                {/* Form Fields */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">

                  {/* Name */}
                  <div className="relative">
                    <UserRound
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#104f38]/60"
                    />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-label="Your name"
                      required
                      autoComplete="name"
                      className="h-[50px] w-full rounded-xl border border-transparent bg-white pl-11 pr-3 text-sm font-medium text-[#163d2d] outline-none transition-all placeholder:text-gray-500 focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/30"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="relative">
                    <Phone
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#104f38]/60"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      aria-label="Phone number"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      title="Enter a valid 10-digit phone number"
                      required
                      className="h-[50px] w-full rounded-xl border border-transparent bg-white pl-11 pr-3 text-sm font-medium text-[#163d2d] outline-none transition-all placeholder:text-gray-500 focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/30"
                    />
                  </div>

                  {/* Bin Size & Quantity */}
                  <div className="relative sm:col-span-2 xl:col-span-1">
                    <Package
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#104f38]/60"
                    />

                    <input
                      type="text"
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      placeholder="Bin size & quantity"
                      aria-label="Bin size and quantity"
                      required
                      className="h-[50px] w-full rounded-xl border border-transparent bg-white pl-11 pr-3 text-sm font-medium text-[#163d2d] outline-none transition-all placeholder:text-gray-500 focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/30"
                    />
                  </div>

                </div>

                {/* ================= ACTION BUTTONS ================= */}

                <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 xl:flex xl:flex-wrap">

                  {/* Get Free Quote */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group col-span-2 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-[#104f38] transition-all duration-300 hover:bg-[#d7f4df] xl:px-6"
                  >
                    <Send
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                    {isSubmitting ? "Submitting..." : "Get Free Quote"}
                  </button>

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${generalMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-[#073b24] transition-all duration-300 hover:bg-[#1fba59] sm:px-6"
                  >
                    <FaWhatsapp size={19} />

                    WhatsApp
                  </a>

                  {/* Call Now */}
                  <a
                    href={`tel:${phoneNumber}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/70 bg-transparent px-4 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#104f38] sm:px-6"
                  >
                    <Phone size={17} />

                    Call Now
                  </a>

                </div>

              </form>

              {/* ================= VIEW ALL PRODUCTS ================= */}

              <div className="mt-6 border-t border-white/15 pt-5">

                <Link
                  href={productsLink}
                  className="group inline-flex items-center gap-3 rounded-full border border-dashed border-white/40 px-4 py-3 text-xs font-semibold text-[#d3e9db] transition-all duration-300 hover:border-white hover:bg-white/10 hover:text-white sm:px-5 sm:text-sm"
                >
                  View all bio medical waste bins

                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}