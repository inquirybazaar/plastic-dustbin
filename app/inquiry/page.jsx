import React from 'react'
import Inquiry from './Inquiry'
import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("inquiry", {
  title: "Polywell Pedal Dustbins - 10L to 30L to 240L to 1100L",
  description:
    "Sangam Plastic Industries Pvt. Ltd. – Polywell is a trusted Plastic Dustbin and Hospital Dustbin Manufacturer providing premium plastic pedal bins for homes, hospitals, and industries.",
});

export default function page() {
    return (
        <Inquiry />
    )
}
