
import AboutClient from "./AboutClient";
import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("about-us", {
  title: "About Sangam Plastic Industries Pvt. Ltd. | Polywell Dustbin Manufacturer",
  description: "Discover the journey of Polywell by Sangam Plastic Industries Pvt. Ltd., a leading manufacturer of plastic dustbins, hospital dustbins, and plastic pedal bins in India.",
});

export default function AboutUsPage() {
  return <AboutClient />;
}
