// The "Who's viewing?" profiles. Every profile is the COMPLETE portfolio; only the design differs.
// To add one: add an entry here, create app/<slug>/page.tsx, and list "/<slug>" in components/SiteChrome.tsx
// if the design brings its own navigation.

export type Profile = {
  slug: string; // URL path, e.g. /newspaper
  name: string;
  blurb: string;
  bg: string;
  face: string;
  glyph: "smile" | "paper" | "search" | "code" | "soon";
  soon?: boolean; // shown greyed out, not clickable
};

export const profiles: Profile[] = [
  { slug: "classic", name: "Studio", blurb: "Doors, story and an ability card", bg: "#e0a458", face: "#1a1818", glyph: "smile" },
  { slug: "developer", name: "Developer", blurb: "A dark, minimal developer portfolio", bg: "#0d0e10", face: "#a9f0d0", glyph: "code" },
  { slug: "newspaper", name: "Newspaper", blurb: "The whole portfolio as a broadsheet", bg: "#ece4d4", face: "#1b1b1b", glyph: "paper" },
  { slug: "search", name: "Search", blurb: "Search me like a search engine", bg: "#3d6fd8", face: "#ffffff", glyph: "search" },
];
