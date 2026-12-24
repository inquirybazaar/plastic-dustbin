import ContactClient from "./ContactClient";
import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("contact-us", {
  title: "Contact Polywell | Plastic & Hospital Dustbin Manufacturer",
  description: "Get in touch with Polywell by Sangam Plastic Industries Pvt. Ltd., a trusted Plastic Dustbin and Hospital Dustbin Manufacturer. Contact us for product inquiries, bulk orders, and dealership opportunities.",
});

export default function AboutUsPage() {
  return <ContactClient />;
}
 