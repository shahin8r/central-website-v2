// Builds must succeed outside Europe without making any Vitec requests.
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(
    typeof input === "string" ? input : input instanceof URL ? input.href : input.url,
  );
  if (url.hostname === "connect.maklare.vitec.net") {
    // Fail even if application code catches fetch errors or supplies a fallback.
    console.error("Unexpected build-time Vitec request:", url.pathname);
    process.exit(1);
  }
  return originalFetch(input, init);
};
