import ProductClient from "./ProductClient";
import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("products", {
  title: "Plastic Dustbin & Plastic Pedal Bins Manufacturer – Polywell",
  description: "Explore Polywell’s range of plastic dustbins, hospital dustbins, and plastic pedal bins manufactured by Sangam Plastic Industries Pvt. Ltd. Designed for durability, hygiene, and long-lasting performance.",
});

export default function AboutUsPage() {
  return <ProductClient />;
}

