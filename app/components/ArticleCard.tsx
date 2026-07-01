import Link from "next/link";
import { Article } from "@/types/article";

type Props = {
  article: Article;
};

export default function ArticleCard({ article }: Props) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow transition hover:shadow-lg">
      <img
        src={article.image}
        alt={article.title}
        className="h-56 w-full object-cover"
      />

      <div className="p-6">

        <span className="rounded bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
          {article.category}
        </span>

        <h2 className="mt-4 text-2xl font-bold">
          {article.title}
        </h2>

        <p className="mt-3 text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center gap-4 text-sm text-gray-500">
          <span>{article.author}</span>
          <span>•</span>
          <span>{article.publishedAt}</span>
          <span>•</span>
          <span>{article.readingTime} min read</span>
        </div>

        <Link
          href={`/articles/${article.slug}`}
          className="mt-6 inline-block font-semibold text-green-600 hover:text-green-700"
        >
          Read More →
        </Link>

      </div>
    </article>
  );
}