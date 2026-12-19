export const BLOG_STATUSES = ["draft", "generating", "needs_attention", "scheduled", "published", "archived"];

export const TOPIC_STATUSES = ["suggested", "approved", "rejected", "used"];

export const DEFAULT_CATEGORIES = [
  {
    name: "Amazon Selling",
    slug: "amazon-selling",
    description: "Account setup, listings, and day-to-day selling on Amazon.",
    seoTitle: "Amazon Selling Guides",
    seoDescription: "Practical Amazon selling guides for listings, account health, and marketplace operations.",
  },
  {
    name: "Amazon FBA",
    slug: "amazon-fba",
    description: "Fulfillment by Amazon workflows, inventory, and operating costs.",
    seoTitle: "Amazon FBA Guides",
    seoDescription: "Amazon FBA guides covering fulfillment, inventory, and seller operations.",
  },
  {
    name: "Shopify Dropshipping",
    slug: "shopify-dropshipping",
    description: "Building and running Shopify stores for dropshipping offers.",
    seoTitle: "Shopify Dropshipping Guides",
    seoDescription: "Shopify dropshipping guides for store setup, products, and conversion.",
  },
  {
    name: "TikTok Shop",
    slug: "tiktok-shop",
    description: "Social commerce selling, affiliates, and TikTok Shop operations.",
    seoTitle: "TikTok Shop Guides",
    seoDescription: "TikTok Shop guides for sellers, affiliates, and product research.",
  },
  {
    name: "Mercari Marketplace",
    slug: "mercari-marketplace",
    description: "Listing, pricing, and selling workflows on Mercari.",
    seoTitle: "Mercari Selling Guides",
    seoDescription: "Mercari marketplace guides for listings, shipping, and seller operations.",
  },
  {
    name: "eBay Selling",
    slug: "ebay-selling",
    description: "eBay listings, search visibility, and seller policies.",
    seoTitle: "eBay Selling Guides",
    seoDescription: "eBay selling guides for listings, product research, and marketplace rules.",
  },
  {
    name: "Facebook Marketplace",
    slug: "facebook-marketplace",
    description: "Local and shipped selling on Facebook Marketplace.",
    seoTitle: "Facebook Marketplace Guides",
    seoDescription: "Facebook Marketplace guides for listings, messaging, and seller operations.",
  },
  {
    name: "AliExpress Dropshipping",
    slug: "aliexpress-dropshipping",
    description: "Supplier sourcing, product research, and AliExpress fulfillment.",
    seoTitle: "AliExpress Dropshipping Guides",
    seoDescription: "AliExpress dropshipping guides for suppliers, products, and order fulfillment.",
  },
  {
    name: "Dropshipping Strategies",
    slug: "dropshipping-strategies",
    description: "Offer design, testing, and operating models for dropshipping.",
    seoTitle: "Dropshipping Strategy Guides",
    seoDescription: "Dropshipping strategy guides for testing offers and running stores.",
  },
  {
    name: "Product Research",
    slug: "product-research",
    description: "Finding products with demand, margin, and fulfillment fit.",
    seoTitle: "Product Research Guides",
    seoDescription: "Product research guides for ecommerce and dropshipping catalogs.",
  },
  {
    name: "Supplier Research",
    slug: "supplier-research",
    description: "Evaluating suppliers, samples, lead times, and reliability.",
    seoTitle: "Supplier Research Guides",
    seoDescription: "Supplier research guides for sourcing and quality control.",
  },
  {
    name: "E-commerce Marketing",
    slug: "ecommerce-marketing",
    description: "Paid ads, creative, SEO, and conversion for online stores.",
    seoTitle: "E-commerce Marketing Guides",
    seoDescription: "E-commerce marketing guides for ads, SEO, and store conversion.",
  },
  {
    name: "Order Fulfillment",
    slug: "order-fulfillment",
    description: "Picking, packing, shipping, and customer delivery operations.",
    seoTitle: "Order Fulfillment Guides",
    seoDescription: "Order fulfillment guides for shipping, tracking, and delivery operations.",
  },
  {
    name: "E-commerce Automation",
    slug: "ecommerce-automation",
    description: "Tools and workflows that reduce repetitive store operations.",
    seoTitle: "E-commerce Automation Guides",
    seoDescription: "E-commerce automation guides for catalog, orders, and support workflows.",
  },
  {
    name: "Business Growth",
    slug: "business-growth",
    description: "Unit economics, hiring, cash flow, and scaling an online business.",
    seoTitle: "Business Growth Guides",
    seoDescription: "Business growth guides for ecommerce operators and dropshipping teams.",
  },
];

export const DEFAULT_AUTOMATION = {
  _id: "main",
  enabled: true,
  postsPerDay: 1,
  publishTime: "10:30",
  timezone: "Asia/Dhaka",
  allowedCategorySlugs: DEFAULT_CATEGORIES.map((item) => item.slug),
  minWords: 2000,
  maxWords: 3000,
  imageCount: 3,
  preferredImageSource: "auto",
  autoPublish: true,
  maxDailyAttempts: 3,
  textModel: "gemini-3.8-flash",
  imageModel: "gemini-nano-banana-3",
  lastSuccessAt: null,
  nextRunAt: null,
  updatedAt: null,
};

export const FREE_TEXT_MODELS = [
  "gemini-3.8-flash",
  "gemini-helium",
  "gemini-4-hydrogen",
  "gemini-3.6-flash",
  "gemini-3.1-flash-lite",
];

export const IMAGE_MODELS = ["gemini-nano-banana-3", "gemini-nano-banana-2.1", "gemini-3.1-flash-image"];

export const ALLOWED_IMAGE_HOSTS = [
  "ik.imagekit.io",
  "upload.wikimedia.org",
  "commons.wikimedia.org",
];
