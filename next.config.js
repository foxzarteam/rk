/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Checkout and payment are disabled for now. The checkout page code is kept.
  async redirects() {
    return [
      {
        source: "/checkout",
        destination: "/cart",
        permanent: false,
      },
    ];
  },
}

module.exports = nextConfig
