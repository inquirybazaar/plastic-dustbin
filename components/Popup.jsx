"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

const productList = [
  "Bio Medical Waste Bins",
  "Wheeled Bins",
  "Plastic Pallets",
  "Industrial Plastic Pallets",
  "Pedal Dustbin",
  "Bio Bins",
  "Waste Bin",
  "Litter Bin",
  "Garbage Dustbin",
  "Outdoor Dustbin",
  "Plastic Dustbin",
  "Wheeled Dustbin",
  "Plastic Waste Bin",
  "Sharp Container",
];

export default function ContactForm() {
  const pathname = usePathname();

  // DISABLE POPUP ON BIO MEDICAL PAGE
  const isExcludedPage = pathname === "/bio-medical";

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // FORM STATES
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [place, setPlace] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState("");
  const [message, setMessage] = useState("");

  // OPEN POPUP AFTER 30% SCROLL
  useEffect(() => {
    // Disable popup on excluded page
    if (isExcludedPage) {
      setIsOpen(false);
      return;
    }

    setIsOpen(false);

    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      if (scrollableHeight <= 0) return;

      const scrolled = window.scrollY;

      // Show popup after 30% scrolling
      if (scrolled >= scrollableHeight * 0.3) {
        setIsOpen(true);

        sessionStorage.setItem("popupShown", "true");

        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    // Check if page is already scrolled
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, isExcludedPage]);

  // CLOSE POPUP
  const handleClose = () => {
    setIsOpen(false);
    setStatus("");
  };

  // RESET FORM
  const resetForm = () => {
    setName("");
    setPhone("");
    setEmail("");
    setPlace("");
    setProduct("");
    setMessage("");
  };

  // SUBMIT FORM
  const submitForm = async () => {
    try {
      setLoading(true);
      setStatus("");

      const websiteUrl =
        window.location.hostname + window.location.pathname;

      const formData = {
        supplierToken: "6a2faa24c9554d0a6b20f87e",
        platform: websiteUrl || "Plastic Dustbin Popup Form",
        platformEmail: "shaanpolywell@gmail.com",
        name: name.trim(),
        phone,
        email: email.trim(),
        place: place.trim() || "Delhi",
        product,
        message: message.trim(),
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        formData
      );

      if (data?.success) {
        setStatus(
          "✅ Your enquiry has been submitted successfully!"
        );

        toast.success("Form Submitted Successfully");

        // WHATSAPP MESSAGE
        const whatsappText = `Hi, I am ${name}.

Email: ${email}

Product: ${product}

Place: ${place}

Message: ${message}

Contact: ${phone}`;

        const waUrl = `https://wa.me/918810422935?text=${encodeURIComponent(
          whatsappText
        )}`;

        setTimeout(() => {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        }, 1000);

        // RESET FORM
        resetForm();

        // CLOSE POPUP AFTER SUCCESS
        setTimeout(() => {
          setIsOpen(false);
          setStatus("");
        }, 3000);
      } else {
        setStatus("❌ Failed to send. Please try again.");

        toast.error("Failed to submit enquiry");
      }
    } catch (error) {
      console.error("Form submission error:", error);

      setStatus("❌ Server error. Try again later.");

      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || isExcludedPage) return;

    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      toast.error("Enter a valid 10-digit phone number");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!product) {
      toast.error("Please select a product");
      return;
    }

    if (!place.trim()) {
      toast.error("Please enter your place");
      return;
    }

    if (!message.trim()) {
      toast.error("Please enter your message");
      return;
    }

    await submitForm();
  };

  // DO NOT RENDER ON BIO MEDICAL PAGE
  if (isExcludedPage || !isOpen) return null;

  // COMMON INPUT STYLE
  const inputClass =
    "w-full min-w-0 p-3 rounded-lg text-black text-sm border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/90 shadow-sm transition disabled:opacity-60";

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-popup-title"
        className="relative flex w-full max-w-3xl md:max-w-5xl max-h-[92dvh] flex-col md:flex-row rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-white/90 to-white/80"
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          aria-label="Close contact form"
          className="absolute top-3 right-3 md:top-4 md:right-4 flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 text-gray-800 hover:bg-red-50 hover:text-red-500 text-xl z-50 transition"
          onClick={handleClose}
        >
          ✕
        </button>

        {/* LEFT IMAGE SECTION */}
        <div className="hidden md:block relative w-1/2 bg-white">
          <Image
            src="/formbg.webp"
            alt="Contact Us"
            fill
            sizes="(min-width: 768px) 50vw, 0px"
            className="object-contain w-full h-full"
          />
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="relative z-30 w-full md:w-1/2 p-5 sm:p-6 md:p-10 bg-white/90 backdrop-blur-sm overflow-y-auto">

          {/* HEADING */}
          <h2
            id="contact-popup-title"
            className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 text-center mb-2 mt-3 md:mt-0"
          >
            Get In Touch With Us
          </h2>

          <div className="w-20 h-[3px] bg-[#F7C600] mx-auto mb-5 md:mb-6 rounded-full" />

          {/* CONTACT FORM */}
          <form
            className="space-y-3 md:space-y-4"
            onSubmit={handleSubmit}
          >
            {/* NAME AND PRODUCT */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Your Name"
                aria-label="Your Name"
                className={inputClass}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
              />

              <select
                value={product}
                aria-label="Select Product"
                onChange={(e) => setProduct(e.target.value)}
                className={inputClass}
                required
                disabled={loading}
              >
                <option value="" disabled>
                  Select Product
                </option>

                {productList.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* PHONE AND EMAIL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                minLength={10}
                pattern="[0-9]{10}"
                placeholder="Phone Number"
                aria-label="Phone Number"
                className={inputClass}
                required
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                disabled={loading}
              />

              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                className={inputClass}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* PLACE */}
            <input
              type="text"
              placeholder="Place"
              aria-label="Place"
              className={inputClass}
              required
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              disabled={loading}
            />

            {/* MESSAGE */}
            <textarea
              placeholder="Message"
              aria-label="Message"
              className={`${inputClass} h-24 md:h-28 resize-none`}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
            />

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-[#F7C600] to-[#F7A400] hover:opacity-90 transition rounded-lg font-semibold text-white text-sm shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Submit Enquiry"}
            </button>

            {/* STATUS MESSAGE */}
            {status && (
              <p
                role="status"
                className={`text-center text-sm mt-2 font-medium ${
                  status.startsWith("✅")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}