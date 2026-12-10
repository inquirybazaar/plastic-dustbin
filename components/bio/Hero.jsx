"use client";
import { Phone, MessageCircle, ArrowDown } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useState } from "react";
import ContactForm from "../Enquiry";
import EnquiryBulkForm from "./EnquiryBulkForm";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="bg-[#F5F6EF] py-8 mt-[95px] md:mt-[135px] lg:py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-5 md:gap-14 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            {/* Top Label */}
            <div className="hidden md:block mb-6 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-amber-700">
              <span className="h-[2px] w-10 bg-amber-700"></span>
              <span>Plastic Dustbin Manufacturer • Est. 1988</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl font-black lg:leading-12 text-[#16241F]  lg:text-5xl">
              Bulk Bio Medical Bins.
              <br />
              <span className="text-lime-700">Factory-Direct</span>{" "}
              <span className="text-[#16241F]">Pricing.</span>
            </h1>

            {/* Description */}
            <p className="mt-4 lg:mt-6 max-w-xl leading-6 text-lg md:leading-9 text-slate-600">
              We manufacture high-grade, color-coded bio-medical waste bins for hospitals, clinics, diagnostic labs, and healthcare distributors across India. GeM-approved and ready for large-scale bulk supply.
            </p>

            {/* Notice Card */}
            <div className="hidden md:block mt-5 md:mt-10 rounded-xl border border-neutral-300 bg-white shadow-sm">
              <div className="border-l-4 border-lime-700 p-4 lg:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center p-2 justify-center rounded-lg bg-amber-100 text-xl">
                    📦
                  </div>

                  <div>
                    <p className="text-lg font-bold text-[#16241F]">
                      Minimum order: 100 units
                    </p>

                    <p className="mt-2 text-slate-600">
                      Bulk & institutional supply only. Not available for
                      single-piece retail purchase.
                    </p>
                  </div>
                </div>
              </div>
            </div>


             <div className="relative md:hidden! mt-4">
            {/* Shadow Card */}
            <div className="absolute inset-4   lg:w-[590px] right-2  lg:h-[505px] top-6 rounded-2xl bg-[#24443A]"></div>

            <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl">
              <img
                src="/realimg2.webp"
                alt="Plastic Dustbins"
                className="h-[300px] w-full object-contain sm:h-[450px] lg:h-[500px]"
              />
            </div>
          </div>

            {/* Buttons */}
            <div className="mt-5 md:mt-10 flex md:flex-row! justify-between md:justify-around gap-2 md:gap-4 sm:flex-row">
              <button
                onClick={() => setIsOpen(true)}
                className="flex text-sm md:text-lg items-center justify-center gap-1 rounded-lg bg-lime-700 px-2 md:px-8 py-4 font-semibold uppercase tracking-wider text-white transition hover:bg-lime-900"
              >
                Get Bulk Pricing
                <ArrowDown size={18} />
              </button>

              <a
                href="https://wa.me/918810422935"
                className="flex text-sm md:text-lg items-center justify-center gap-1 rounded-lg bg-[#16241F] px-2 md:px-8 py-4 font-semibold uppercase tracking-wider text-white transition hover:bg-[#23362f]"
              >
                WhatsApp Bulk
                <SiWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden md:block">
            {/* Shadow Card */}
            <div className="absolute inset-4   lg:w-[590px] right-2  lg:h-[505px] top-6 rounded-2xl bg-[#24443A]"></div>

            <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl">
              <img
                src="/realimg2.webp"
                alt="Plastic Dustbins"
                className="h-[300px] w-full object-contain sm:h-[450px] lg:h-[500px]"
              />
            </div>
          </div>
        </div>
      </div>

      <EnquiryBulkForm isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </section>
  );
}
