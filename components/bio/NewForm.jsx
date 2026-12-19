"use client";

import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function NewForm() {
  const [company, setCompany] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [place, setPlace] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const submitForm = async () => {
    try {
      setLoading(true);
      const webisteUrl = window.location.hostname + window.location.pathname;
      const formData = {
        supplierToken: "6a2faa24c9554d0a6b20f87e",
        platform:  webisteUrl || "Plastic Dustbin Manufacturer Popup Form",
        platformEmail: "shaanpolywell@gmail.com",
        name: company,
        phone,
        email: email || "NA",
        place: place,
        product,
        message: ` Name: ${company || "N/A"},  Quantity: ${quantity} `,
      };
      console.log(formData);

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        formData,
      );

      if (data?.success) {
        setSubmitted(true);

        setSuccessMessage("✅ Your enquiry has been submitted successfully!");

        toast.success("Form Submitted Successfully");

        const whatsappText = `Hi, I am ${name}.
  Email: ${email}
  Product: ${product}
  
  Message: ${message}
  
  Contact: ${phone}`;

        const waUrl = `https://wa.me/+918810422935?text=${encodeURIComponent(
          whatsappText,
        )}`;

        setTimeout(() => {
          window.open(waUrl, "_blank");
        }, 1000);

        // RESET
        setName("");
        setPhone("");
        setEmail("");
        setProduct("");
        setMessage("");
        setPlace("");
        setCompany("");
        setBusinessType("")
        setQuantity("")
        // setOtp("");

        // setShowOtpBox(false);
        // setIsPhoneVerified(false);

        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 4000);
      } else {
        setSuccessMessage("❌ Failed to send. Please try again.");
      }
    } catch (error) {
      console.log(error);

      setSuccessMessage("❌ Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="bg-[#0f5d3f] md:hidden py-6 md:py-12 px-4 md:px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
       

        {/* RIGHT FORM */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-xl tracking-wide">
              BULK SUPPLY ENQUIRY
            </h3>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              submitForm();
            }}
          >
            {/* Company */}
            <div>
              <label className="text-xs text-gray-500">
                01 —  NAME
              </label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                disabled={loading}
                type="text"
                placeholder="e.g. Nagar Nigam, Apollo Hospitals"
                className="w-full mt-1 border rounded-lg px-3 py-2 text-sm"
              />
            </div>
               {/* Phone */}
            <div>
              <label className="text-xs text-gray-500">02 — PHONE NUMBER</label>
              <input
                value={phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ""); // remove non-numbers
                  if (value.length <= 10) {
                    setPhone(value);
                  }
                }}
                required
                disabled={loading}
                type="tel"
                inputMode="numeric"
                placeholder="10-digit mobile number"
                className="w-full mt-1 border rounded-lg px-3 py-2 text-sm"
              />
            </div>

           

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                <label className="text-xs text-gray-500">
                  03 — CITY / STATE
                </label>
                <input
                  value={place}
                  onChange={(e) => setPlace(e.target.value)}
                  required
                  disabled={loading}
                  type="text"
                  placeholder="e.g. Pune, Maharashtra"
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">
                  04 — QUANTITY REQUIRED
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="p-3 rounded-md w-full bg-white/95 text-gray-800 outline-none border border-gray-300 focus:ring-2 focus:ring-[#F7C600]"
                  required
                  disabled={loading}
                >
                  <option value="" disabled>
                    Select Range
                  </option>

                  <option value="100-249">100-249 Units</option>

                  <option value="250-499">250-499 Units</option>

                  <option value="500-999">500-999 Units</option>

                  <option value="1000+">1000+ Units</option>
                </select>
              </div>

              
            </div>

         

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-lime-800 text-white py-3 rounded-lg mt-2 hover:bg-[#0f5d3f] transition"
            >
              {loading ? " SUBMITTING BULK ENQUIRY..." : "REQUEST BULK QUOTE →"}
            </button>

            <p className="text-xs text-center text-gray-500 mt-2">
              Minimum order quantity: <strong>100 units</strong>. Our team
              responds within one business day.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
