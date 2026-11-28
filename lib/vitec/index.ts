import "server-only";
import { VitecClient } from "./client";
export function vitec() {
  return new VitecClient({
    username: process.env.VITEC_USERNAME,
    password: process.env.VITEC_PASSWORD,
    authKey: process.env.VITEC_AUTH_KEY,
    customerId: process.env.VITEC_CUSTOMER_ID || "M10076",
  });
}
