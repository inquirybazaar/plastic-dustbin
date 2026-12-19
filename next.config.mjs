/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js streams metadata into <body> on dynamically rendered pages.
  // Matching every user agent keeps title/description/canonical in <head>.
  htmlLimitedBots: /.*/,
  images: {
    domains: ["res.cloudinary.com", "cdn.sanity.io"],
  },
};

export default nextConfig;
