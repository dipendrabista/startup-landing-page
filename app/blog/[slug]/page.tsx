import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../data";

type Params = { slug: string };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default function BlogPostPage({ params }: { params: Params }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return notFound();
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/blog" className="text-sm text-blue-600 dark:text-blue-400">
        ← Back to Blog
      </Link>
      <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
        {post.title}
      </h1>
      <time className="mt-2 block text-xs text-gray-500 dark:text-gray-400">
        {new Date(post.date).toLocaleDateString()}
      </time>
      {post.tags && post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
            >
              {t}
            </span>
          ))}
        </div>
      )}
      <div className="prose dark:prose-invert mt-6">
        {post.content.split("\n").map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </article>
  );
}


