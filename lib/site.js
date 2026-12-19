import { defaultContent } from "./defaults";

export const site = defaultContent.site;
export const nav = defaultContent.nav;
export const sectors = defaultContent.sectors;
export const teamPhotos = defaultContent.team.slice(0, 4).map((person) => person.image);
export const team = defaultContent.team;
export const categories = defaultContent.categories.map((category) => ({
  ...category,
  count:
    category.id === "all"
      ? defaultContent.cases.length
      : defaultContent.cases.filter((item) => item.category === category.id).length,
}));
export const cases = defaultContent.cases;
export const testimonials = defaultContent.testimonials;
export const faqs = defaultContent.faqs;
export const posts = defaultContent.posts;
export const services = defaultContent.services;
export const footer = defaultContent.footer;
export const video = defaultContent.about.video;
export const routes = [
  "/",
  "/about",
  "/team",
  "/work",
  "/services",
  "/services/dropshipping",
  "/services/digital-marketing",
  "/services/web",
  "/insights",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];
