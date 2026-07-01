import ArticleCard from "@/app/components/ArticleCard";
import { articles } from "../data/articles";

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="mx-auto max-w-7xl px-6 py-16">

        <h1 className="mb-3 text-5xl font-bold">
          Latest Articles
        </h1>

        <p className="mb-12 text-slate-600">
          Science-based fitness, nutrition, and workout guides.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
            />
          ))}

        </div>

      </section>
    </main>
  );
}