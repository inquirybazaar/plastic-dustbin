import React from 'react'
import BulkInquiry from './BulkInquiry'
import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("bio-medical", {
  title: "Bio Medical Waste Bin Manufacturer | Polywell",
  description: "Explore Polywell bio-medical waste bins and request a bulk quotation.",
});

export default function page() {
  return (
    <>
    <BulkInquiry/>
    </>
  )
}
