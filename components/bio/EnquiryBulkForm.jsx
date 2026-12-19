"use client";

import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import NewForm from "./NewForm";

export default function EnquiryBulkForm({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // FORM STATES
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [place, setPlace] = useState("");
  const [quantity, setQuantity] = useState("");

  if (!isOpen) return null;

  // RESET FORM
  const resetForm = () => {
    setName("");
    setPhone("");
    setPlace("");
    setQuantity("");
  };

  // SUBMIT FORM
  const submitForm = async () => {
    try {
      setLoading(true);
      setSuccessMessage("");

      const websiteUrl =
        window.location.hostname + window.location.pathname;

      const formData = {
        supplierToken: "6a2faa24c9554d0a6b20f87e",
        platform:
          websiteUrl || "Plastic Dustbin Manufacturer Popup Form",
        platformEmail: "shaanpolywell@gmail.com",
        name: name.trim(),
        phone,
        email: "NA",
        place: place.trim(),
        product: "Bio Medical Waste Bins",
        message: `Quantity Required: ${quantity} Units`,
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        formData
      );

      if (data?.success) {
        setSubmitted(true);

        setSuccessMessage(
          "✅ Your enquiry has been submitted successfully!"
        );

        toast.success("Form Submitted Successfully");

        // WHATSAPP MESSAGE
        const whatsappText = `Hi, I am ${name}.

I would like to enquire about bulk supply.

Name: ${name}
Mobile: ${phone}
Place: ${place}
Quantity Required: ${quantity} Units`;

        const waUrl = `https://wa.me/918810422935?text=${encodeURIComponent(
          whatsappText
        )}`;

        setTimeout(() => {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        }, 1000);

        // RESET FORM
        resetForm();

        // CLOSE POPUP
        setTimeout(() => {
          setSubmitted(false);
          setSuccessMessage("");
          onClose();
        }, 4000);
      } else {
        setSuccessMessage(
          "❌ Failed to send. Please try again."
        );

        toast.error("Failed to submit enquiry");
      }
    } catch (error) {
      console.error("Form submission error:", error);

      setSuccessMessage(
        "❌ Server error. Try again later."
      );

      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || submitted) return;

    if (!name.trim()) {
      return toast.error("Please enter your name");
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return toast.error("Enter a valid 10-digit mobile number");
    }

    if (!place.trim()) {
      return toast.error("Please enter your city or state");
    }

    if (!quantity) {
      return toast.error("Please select required quantity");
    }

    await submitForm();
  };

  // COMMON INPUT STYLE
  const inputClass =
    "w-full mt-1.5 border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 bg-white outline-none focus:border-lime-700 focus:ring-2 focus:ring-lime-700/10 transition disabled:opacity-60";

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bulk-enquiry-title"
          className="relative w-full max-w-lg rounded-2xl bg-white p-5 sm:p-6 md:p-8 shadow-xl max-h-[90dvh] overflow-y-auto"
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-500 text-lg transition"
          >
            ✕
          </button>

          {/* HEADING */}
          <div className="mb-6 pr-6">
            <h3
              id="bulk-enquiry-title"
              className="text-xl md:text-2xl font-semibold tracking-wide text-gray-900"
            >
              BULK SUPPLY ENQUIRY
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Fill in your details to request a bulk supply quote.
            </p>

            <div className="w-16 h-1 bg-lime-800 rounded-full mt-3" />
          </div>

          {/* FORM */}
          <form
            className="space-y-4"
            onSubmit={handleSubmit}
          >
            {/* NAME */}
            <div>
              <label
                htmlFor="bulk-name"
                className="text-xs font-medium tracking-wide text-gray-600"
              >
                01 — YOUR NAME
                <span className="text-red-500 ml-1">*</span>
              </label>

              <input
                id="bulk-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                className={inputClass}
                required
                disabled={loading || submitted}
              />
            </div>

            {/* MOBILE NUMBER */}
            <div>
              <label
                htmlFor="bulk-phone"
                className="text-xs font-medium tracking-wide text-gray-600"
              >
                02 — MOBILE NUMBER
                <span className="text-red-500 ml-1">*</span>
              </label>

              <input
                id="bulk-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                maxLength={10}
                minLength={10}
                pattern="[0-9]{10}"
                placeholder="Enter 10-digit mobile number"
                className={inputClass}
                required
                disabled={loading || submitted}
              />
            </div>

            {/* PLACE */}
            <div>
              <label
                htmlFor="bulk-place"
                className="text-xs font-medium tracking-wide text-gray-600"
              >
                03 — PLACE / CITY / STATE
                <span className="text-red-500 ml-1">*</span>
              </label>

              <input
                id="bulk-place"
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="e.g. Pune, Maharashtra"
                className={inputClass}
                required
                disabled={loading || submitted}
              />
            </div>

            {/* QUANTITY REQUIRED */}
            <div>
              <label
                htmlFor="bulk-quantity"
                className="text-xs font-medium tracking-wide text-gray-600"
              >
                04 — QUANTITY REQUIRED
                <span className="text-red-500 ml-1">*</span>
              </label>

              <select
                id="bulk-quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={`${inputClass} cursor-pointer`}
                required
                disabled={loading || submitted}
              >
                <option value="" disabled>
                  Select Quantity Range
                </option>

                <option value="100-249">
                  100–249 Units
                </option>

                <option value="250-499">
                  250–499 Units
                </option>

                <option value="500-999">
                  500–999 Units
                </option>

                <option value="1000+">
                  1000+ Units
                </option>
              </select>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading || submitted}
              className="w-full bg-lime-800 hover:bg-[#0f5d3f] text-white py-3.5 rounded-lg mt-2 font-medium text-sm tracking-wide transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? "SUBMITTING ENQUIRY..."
                : submitted
                  ? "ENQUIRY SUBMITTED"
                  : "REQUEST BULK QUOTE →"}
            </button>

            {/* MINIMUM ORDER INFORMATION */}
            <p className="text-xs text-center text-gray-500 leading-relaxed">
              Minimum order quantity:{" "}
              <strong className="text-gray-700">100 units.</strong>
              <br />
              Our team responds within one business day.
            </p>

            {/* STATUS MESSAGE */}
            {successMessage && (
              <p
                role="status"
                className={`text-sm text-center font-medium ${
                  submitted
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {successMessage}
              </p>
            )}
          </form>
        </div>
      </div>

      <NewForm onClick={onClose} />
    </>
  );
}