/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site is fully static — export to plain HTML/CSS/JS for simple, host-agnostic deploys.
  output: "export",
  images: { unoptimized: true },
};
export default nextConfig;
