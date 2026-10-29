/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    /* AVIF primero: las capturas de los proyectos son texto fino sobre fondos
       planos, y ahí pesa la mitad que WebP a la misma nitidez. */
    formats: ["image/avif", "image/webp"],
    /* 90 sólo para las capturas de la obra, donde se lee texto chico; el resto
       queda en el 75 de siempre. Desde Next 16 la lista es obligatoria. */
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
