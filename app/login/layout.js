import { withCanonical } from "@/lib/metadata";

export const metadata = withCanonical("login", {
  title: "Login | Polywell",
  robots: {
    index: false,
    follow: false,
  },
});

export default function LoginLayout({ children }) {
  return children;
}
