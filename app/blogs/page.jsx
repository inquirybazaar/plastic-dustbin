

import BlogClient from "./BlogClient";
import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("blogs", {
  title: "Plastic Dustbin Manufacturer Blog | Polywell Waste Management Insights",
  description: "Explore expert articles on plastic dustbins, hospital waste bins, and hygiene solutions from Polywell, a trusted Plastic Pedal Bins Manufacturer in India.",
});

export default function AboutUsPage() {
  return <BlogClient />;
}
