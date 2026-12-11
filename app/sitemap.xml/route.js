export const dynamic = "force-dynamic";

import { categories } from "@/Data";
import { client } from "@/lib/sanity";
import { groq } from "next-sanity";

// Fetch all blogs from Sanity
async function getAllBlogs() {
  const query = groq`*[_type=="blog"]{slug, date}`;
  return client.fetch(query);
}

export async function GET() {
  const baseUrl = "https://plasticdustbinmanufacturer.com";

  // Flatten all products
  const allProducts = categories.flatMap((c) => c.products);

  // Fetch blogs
  const blogs = await getAllBlogs();

  // Static pages (About, Contact, Blog Listing)
  const staticPages = [
    { loc: `${baseUrl}/about-us`, priority: 0.8, changefreq: "yearly" },
    { loc: `${baseUrl}/contact-us`, priority: 0.8, changefreq: "yearly" },
    { loc: `${baseUrl}/products`, priority: 0.8, changefreq: "yearly" },
    { loc: `${baseUrl}/blogs`, priority: 0.9, changefreq: "weekly" },
    { loc: `${baseUrl}/bio-medical`, priority: 0.8, changefreq: "yearly" },
    { loc: `${baseUrl}/bulk-inquiry`, priority: 0.7, changefreq: "yearly" },
    { loc: `${baseUrl}/inquiry`, priority: 0.7, changefreq: "yearly" },
    { loc: `${baseUrl}/privacy-policy`, priority: 0.3, changefreq: "yearly" },
    { loc: `${baseUrl}/terms-conditions`, priority: 0.3, changefreq: "yearly" },
    { loc: `${baseUrl}/shipping-policy`, priority: 0.3, changefreq: "yearly" },
    { loc: `${baseUrl}/return-refund`, priority: 0.3, changefreq: "yearly" },
  ]
    .map(
      (page) => `
      <url>
        <loc>${page.loc}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>${page.changefreq}</changefreq>
        <priority>${page.priority}</priority>
      </url>
    `
    )
    .join("");

  // Homepage
  const homepage = `
    <url>
      <loc>${baseUrl}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>daily</changefreq>
      <priority>1.0</priority>
    </url>
  `;

  // Categories
  const categoryUrls = categories
    .map(
      (cat) => `
      <url>
        <loc>${baseUrl}/categories/${cat.id}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
      </url>
    `
    )
    .join("");

  // Products
  const productUrls = allProducts
    .map(
      (product) => `
      <url>
        <loc>${baseUrl}/products/${product.id}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
      </url>
    `
    )
    .join("");

  // Blogs (Individual Posts)
  const blogUrls = blogs
    .map(
      (blog) => `
      <url>
        <loc>${baseUrl}/blogs/${blog.slug.current}</loc>
        <lastmod>${
          blog.date ? new Date(blog.date).toISOString() : new Date().toISOString()
        }</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.6</priority>
      </url>
    `
    )
    .join("");

  // Combine all
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${homepage}
    ${staticPages}
    ${categoryUrls}
    ${productUrls}
    ${blogUrls}
  </urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
