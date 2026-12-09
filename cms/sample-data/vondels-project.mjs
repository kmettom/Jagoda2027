// Sample project from the Figma "Project / Website Example" frame (2086:209).
// Writes vondels-project.ndjson for: npx sanity documents create (see README note in the thread).
import { writeFileSync } from "node:fs";

let n = 0;
const key = () => `k${(++n).toString(36).padStart(6, "0")}`;
const span = (text, bold = false) => ({ _type: "span", _key: key(), text, marks: bold ? ["strong"] : [] });
const block = (children, style = "normal") => ({ _type: "block", _key: key(), style, markDefs: [], children });
const p = (text) => block([span(text)]);
const lead = (boldText, rest) => block([span(boldText, true), span(rest)]);
const sub = (text) => block([span(text)], "h3");
const text = (heading, body, column = "middle", showContents = false) => ({ _type: "projectTextBlock", _key: key(), heading, body, column, showContents });
const images = (layout) => ({ _type: "projectImagesBlock", _key: key(), layout, images: [] });

const doc = {
  _id: "project-vondels",
  _type: "project",
  title: "Vondels",
  slug: { _type: "slug", current: "vondels" },
  client: "Vondels",
  services: ["UI/UX Redesign"],
  year: "2026",
  context: "GoodKarma Agency",
  shortDescription:
    "Vondels is an Amsterdam-based design brand creating handcrafted glass ornaments and holiday decorations, sold through retailers worldwide.\n\nI redesigned their e-commerce experience for both consumers and wholesale buyers, bringing three separate online stores into one clear structure, where wholesale buyers can order current stock and preorders in one place.",
  website: { label: "Visit website", url: "https://www.vondels.com" },
  sections: [
    images("three"),
    text("Challenge", [
      p("Vondels was running three separate online stores. Wholesale buyers had to choose which store to enter each session, switching between preorders and current stock. This confused buyers and created constant technical work for the team. The goal was one platform with one ordering experience, where buyers can access both current stock and preorders without switching stores."),
    ], "middle", true),
    images("wide"),
    text("Research", [
      p("We mapped the existing wholesale journey across the current-stock and preorder stores and reviewed how products, collections, availability and order types were organised. We looked for moments where buyers had to switch stores or could miss upcoming collections."),
      sub("What we learned"),
      p("Wholesale buyers need product information that helps them decide quickly. Availability needs to be visible before a product is added to an order. Large seasonal collections need a clear hierarchy to be easy to browse."),
      sub("Target users"),
      p("Wholesale buyers: retailers ordering current stock and preorders for their stores. Consumers: customers buying directly from the Vondels store."),
    ]),
    images("three"),
    text("Key decisions", [
      lead("One platform for consumers and wholesale buyers. ", "Wholesale buyers had to switch stores to move between current stock and preorders, and could miss upcoming collections. The three stores were brought together into one platform serving both consumers and wholesale buyers. The client wanted direct orders and preorders kept separate, so I designed the structure to show both in one place while keeping their fulfilment separate."),
      lead("A clearer structure. ", "Large seasonal collections were hard to browse, and the original sitemap split consumers and wholesale buyers into different ordering environments. I designed a new structure that brings both into one system, separating direct orders, preorders and supporting categories, so every customer can find the right collection faster."),
    ], "right"),
    images("right"),
    text("Design", [
      p("I created three visual directions: structured and minimal, bold and expressive, and refined editorial. Each explored how to balance Vondels' playful product world with a clear ordering experience. The chosen direction combines clear layouts with an energetic visual character: a soft blush base, deep burgundy accents and bold product photography."),
      p("Because buyers need to decide quickly, the typography has two roles. A display typeface adds personality to campaign moments, and a clean sans-serif keeps navigation, prices and product details easy to read."),
      p("I designed a responsive component system (navigation, product cards, filters, product details and cart) shared across the consumer and wholesale journeys, so both audiences get a consistent experience."),
    ]),
    images("wide"),
    text("Outcome", [
      p("The redesign launched as one platform for both retail customers and wholesale accounts, replacing three separate stores."),
      p("For wholesale buyers, the main source of friction is gone: they no longer choose a store before ordering, and preorder collections sit alongside current stock instead of in a separate environment. Product status is clear before an item goes into the order, which supports the quick, confident decisions buyers need when placing large seasonal orders."),
      p("For Vondels, a single platform reduces the technical work of running three stores and gives the team one structure to grow with each new collection. The shared component system also keeps design and development aligned as new pages and product groups are added."),
    ]),
  ],
  seoTitle: "Vondels e-commerce redesign – Jagoda Kondratiuk",
  seoDescription:
    "UI/UX redesign for Vondels: three online stores brought into one platform for consumers and wholesale buyers, with current stock and preorders in one place.",
  orderRank: "0|100000:",
};

writeFileSync(new URL("./vondels-project.json", import.meta.url), JSON.stringify(doc, null, 2));
console.log("ok");
