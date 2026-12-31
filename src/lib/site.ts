export const SITE_URL = "https://ruby.com.ng";

export const SITE_NAME = "Rubyzatelier";

export const SITE_DESCRIPTION =
  "Affordable women's clothing store in Oriokuta, Ogijo. Dresses, office wear, church outfits and party looks. Shop in store or order on WhatsApp, with delivery across Nigeria.";

// Homepage title in search results: what we are and where, then the brand.
export const HOME_TITLE = `Women's Clothing Store in Ogijo | ${SITE_NAME}`;

// Local areas served, used for local SEO copy and structured data.
export const SERVICE_AREAS = ["Ogijo", "Itaoluwo", "Lukosi"];

export const BUSINESS_ADDRESS = {
  streetAddress: "Near Maradox Supermarket, Oriokuta",
  addressLocality: "Ogijo",
  addressRegion: "Ogun State",
  postalCode: "121101",
  addressCountry: "NG",
};

export const STORE_ADDRESS = "Near Maradox Supermarket, Oriokuta, Ogijo 121101, Ogun State";

// Doors open Monday 4 January 2027, 9am Lagos time. Pages that mention the
// store switch from "opening" to "open" by themselves within an hour of this.
const STORE_OPENS_AT = Date.parse("2027-01-04T09:00:00+01:00");
export const STORE_OPENING_LABEL = "Monday 4 January";

export function isStoreOpen(): boolean {
  return Date.now() >= STORE_OPENS_AT;
}

export const BUSINESS_PHONE = "+2347088183504";
export const BUSINESS_PHONE_DISPLAY = "07088183504";
export const WHATSAPP_URL = `https://wa.me/${BUSINESS_PHONE.replace(/[^0-9]/g, "")}`;

// The live TikTok handle really does end without the final "r".
export const TIKTOK_HANDLE = "shoprubyzatelie";

export const INSTAGRAM_HANDLE = "shoprubyzatelier";

// Bank transfer details shown to customers at checkout. Orders are confirmed
// manually by admin once payment is received - there's no payment gateway.
export const BANK_TRANSFER = {
  bankName: process.env.BANK_NAME || "Not yet configured",
  accountName: process.env.BANK_ACCOUNT_NAME || "Not yet configured",
  accountNumber: process.env.BANK_ACCOUNT_NUMBER || "0000000000",
  isConfigured: Boolean(process.env.BANK_ACCOUNT_NUMBER),
};
