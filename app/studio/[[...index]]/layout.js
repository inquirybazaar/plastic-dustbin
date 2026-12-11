import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("studio", {
  title: "Studio | Polywell",
  robots: {
    index: false,
    follow: false,
  },
});

export default function StudioLayout({ children }) {
  return children;
}
