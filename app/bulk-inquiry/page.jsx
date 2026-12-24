
import React from 'react'
import BulkInquiry from './BulkInquiry'
import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("bulk-inquiry", {
  title: "Bulk Plastic Dustbin Inquiry | Polywell",
  description: "Request a bulk quotation for Polywell plastic dustbins.",
});

export default function page() {
  return (
    <>
    <BulkInquiry/>
    </>
  )
}
