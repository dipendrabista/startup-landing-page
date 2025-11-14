export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  excerpt: string;
  content: string;
  tags?: string[];
};

export const posts: Post[] = [
  {
    slug: "welcome-to-startly",
    title: "Welcome to Startly",
    date: "2025-11-10",
    excerpt: "We built a modern starter to help you launch faster with confidence.",
    tags: ["announcement"],
    content: `
Startly helps founders ship beautiful, responsive landings in hours—not weeks.

What you get:
- Clean, modern UI with Tailwind
- Sections for hero, features, pricing, FAQ, contact, newsletter
- Ready-to-extend blog & changelog

We're just getting started. Stay tuned!`,
  },
  {
    slug: "changelog-0-1-0",
    title: "Changelog 0.1.0",
    date: "2025-11-11",
    excerpt: "Added contact/newsletter endpoints, improved spacing, and a new blog.",
    tags: ["changelog"],
    content: `
What's new:
- Contact and Newsletter API routes
- New Blog section and pages
- UI polish and accessibility improvements

Up next:
- Email delivery via Resend
- More sections and starter presets`,
  },
];


