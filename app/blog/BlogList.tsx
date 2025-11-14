'use client';

import React from "react";
import Link from "next/link";
import type { Post } from "./data";

export default function BlogList({ initialPosts }: { initialPosts: Post[] }) {
  const [filter, setFilter] = React.useState<'all' | 'changelog' | 'announcement'>('all');
  const filtered = React.useMemo(() => {
    if (filter === 'all') return initialPosts;
    return initialPosts.filter(p => p.tags?.includes(filter));
  }, [initialPosts, filter]);

  const tabs = [
    { value: 'all' as const, label: 'All' },
    { value: 'changelog' as const, label: 'Changelog' },
    { value: 'announcement' as const, label: 'Announcements' },
  ];

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {tabs.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`px-3 py-1.5 rounded-md text-sm border ${
              filter === value
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent'
                : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6">
        {filtered.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors bg-white dark:bg-gray-900"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                {p.title}
              </h2>
              <time className="text-xs text-gray-500 dark:text-gray-400">
                {new Date(p.date).toLocaleDateString()}
              </time>
            </div>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{p.excerpt}</p>
            {p.tags && p.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </>
  );
}


