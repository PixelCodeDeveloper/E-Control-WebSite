import type { NextConfig } from "next";

const config: NextConfig = {
  // Old page addresses keep working.
  redirects: async () => [
    { source: "/coaching", destination: "/software/institute-management", permanent: true },
    { source: "/pg", destination: "/software/pg-management", permanent: true },
    { source: "/shop", destination: "/software/shop-management", permanent: true },
  ],
};

export default config;
