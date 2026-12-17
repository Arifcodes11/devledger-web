/**
 * Public URL of the DevLedger API (Render), e.g.
 * https://devledger-api-ynsy.onrender.com — set NEXT_PUBLIC_SERVER_URL in Vercel.
 * Falls back to the local API for development.
 */
export const serverUrl = (
  process.env.NEXT_PUBLIC_SERVER_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");
