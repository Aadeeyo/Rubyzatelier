export const SITE_URL = "https://ruby.com.ng";

export const SITE_NAME = "Rubyzatelier";

export const SITE_DESCRIPTION =
  "Elegant, affordable fashion curated for women moving effortlessly between work, worship, relationships, and celebration.";

export const TAGLINE = "Bringing Elegant Fashion Closer to Home";

// Local areas served, used for local SEO copy and structured data.
export const SERVICE_AREAS = ["Ogijo", "Itaoluwo", "Lukosi"];

export const BUSINESS_ADDRESS = {
  streetAddress: "Oriokuta",
  addressLocality: "Ogijo",
  addressRegion: "Ogun State",
  postalCode: "121101",
  addressCountry: "NG",
};

export const STORE_ADDRESS = "Oriokuta, Ogijo 121101, Ogun State";

export const BUSINESS_PHONE = "+2347088183504";
export const BUSINESS_PHONE_DISPLAY = "07088183504";
export const WHATSAPP_URL = `https://wa.me/${BUSINESS_PHONE.replace(/[^0-9]/g, "")}`;

// The live TikTok handle really does end without the final "r".
export const TIKTOK_HANDLE = "shoprubyzatelie";

// Left null until confirmed: anything null here is hidden across the site, so
// customers never see a dead link or an inbox nobody receives.
export const INSTAGRAM_HANDLE: string | null = null;
export const CONTACT_EMAIL: string | null = null;

// Bank transfer details shown to customers at checkout. Orders are confirmed
// manually by admin once payment is received - there's no payment gateway.
export const BANK_TRANSFER = {
  bankName: process.env.BANK_NAME || "Not yet configured",
  accountName: process.env.BANK_ACCOUNT_NAME || "Not yet configured",
  accountNumber: process.env.BANK_ACCOUNT_NUMBER || "0000000000",
  isConfigured: Boolean(process.env.BANK_ACCOUNT_NUMBER),
};
