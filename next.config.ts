import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  distDir: process.env.CENTRAL_TEST_BUILD === "1" ? ".next-test" : ".next",
  experimental: {
    useTypeScriptCli: false,
    webpackBuildWorker: false,
    workerThreads: true,
    cpus: 2,
  },
  async redirects() {
    return [
      {
        source: "/om-oss",
        destination: "/kontakt#contact-team-title",
        permanent: true,
      },
      { source: "/underhand", destination: "/#underhand", permanent: true },
      {
        source: "/forsaljningsprocess",
        destination: "/bostadsguiden",
        permanent: true,
      },
      { source: "/bostad/:id", destination: "/bostader/:id", permanent: true },
    ];
  },
};
export default config;
