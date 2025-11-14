import React from "react";
import { posts } from "./data";
import BlogList from "./BlogList";

export const metadata = {
  title: "Blog • Startly",
  description: "Updates, guides, and changelogs for Startly.",
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold mb-3">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
          Blog & Changelog
        </span>
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Product updates, announcements, and tips to help you launch faster.
      </p>
      <BlogList initialPosts={sorted} />
    </div>
  );
}


