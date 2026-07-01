import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-green-600">
            Kaisen Fitness
          </h1>

          <nav className="hidden gap-8 md:flex">
            <Link href="/">Home</Link>
            <Link href="/articles">Articles</Link>
            <Link href="/nutrition">Nutrition</Link>
            <Link href="/workouts">Workouts</Link>
            <Link href="/calculators">Calculators</Link>
            <Link href="/about">About</Link>
          </nav>

          <button className="rounded-lg bg-green-600 px-5 py-2 text-white">
            Subscribe
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            Science-Based Fitness
          </span>

          <h2 className="mt-6 text-5xl font-extrabold leading-tight text-slate-900">
            Build Muscle.
            <br />
            Lose Fat.
            <br />
            Stay Healthy.
          </h2>

          <p className="mt-6 max-w-xl text-lg text-slate-600">
            Practical fitness advice backed by research.
            Learn nutrition, fat loss, strength training,
            and healthy habits without the myths.
          </p>

          <div className="mt-10 flex gap-4">
            <Link
              href="/articles"
              className="rounded-xl bg-green-600 px-6 py-4 font-semibold text-white"
            >
              Read Articles
            </Link>

            <Link
              href="/calculators"
              className="rounded-xl border border-slate-300 px-6 py-4 font-semibold"
            >
              Fitness Tools
            </Link>
          </div>

          <div className="mt-12 flex gap-10">
            <div>
              <p className="text-3xl font-bold">150+</p>
              <p className="text-slate-500">Articles</p>
            </div>

            <div>
              <p className="text-3xl font-bold">20K+</p>
              <p className="text-slate-500">Readers</p>
            </div>

            <div>
              <p className="text-3xl font-bold">12</p>
              <p className="text-slate-500">Calculators</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex h-[500px] w-full items-center justify-center rounded-3xl bg-gradient-to-br from-green-400 to-green-700 text-8xl shadow-2xl">
            💪
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-center justify-between">
          <h3 className="text-3xl font-bold">
            Browse Categories
          </h3>

          <Link
            href="/categories"
            className="text-green-600 font-semibold"
          >
            View All →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            "🔥 Fat Loss",
            "🥗 Nutrition",
            "🏋️ Workout",
            "💪 Muscle",
            "💊 Supplements",
            "❤️ Health",
            "😴 Recovery",
            "🏃 Cardio",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white p-8 shadow transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h4 className="text-xl font-semibold">{item}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <span className="text-green-400">
            Featured Article
          </span>

          <h2 className="mt-3 text-5xl font-bold">
            Why Belly Fat Is Hard to Lose
          </h2>

          <p className="mt-6 max-w-3xl text-slate-300">
            Learn the science of visceral fat,
            hormones, metabolism, calorie deficit,
            and sustainable fat loss.
          </p>

          <button className="mt-8 rounded-xl bg-green-500 px-8 py-4 font-semibold">
            Read Now
          </button>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">
          Latest Articles
        </h2>

        <div className="grid gap-8 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <article
              key={item}
              className="overflow-hidden rounded-2xl bg-white shadow"
            >
              <div className="h-56 bg-slate-300"></div>

              <div className="p-6">
                <span className="text-sm text-green-600">
                  Nutrition
                </span>

                <h3 className="mt-3 text-2xl font-bold">
                  High Protein Foods
                </h3>

                <p className="mt-3 text-slate-600">
                  Discover affordable foods rich in
                  protein for muscle growth.
                </p>

                <button className="mt-6 text-green-600 font-semibold">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fitness Tools */}
      <section className="bg-green-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-10 text-3xl font-bold">
            Free Fitness Calculators
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              "BMI",
              "Calories",
              "Protein",
              "BMR",
            ].map((tool) => (
              <div
                key={tool}
                className="rounded-2xl bg-white p-8 text-center shadow"
              >
                <h3 className="text-2xl font-bold">
                  {tool}
                </h3>

                <p className="mt-2 text-slate-500">
                  Free Calculator
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-4xl font-bold">
          Join 20,000+ Fitness Readers
        </h2>

        <p className="mt-5 text-slate-600">
          Weekly evidence-based fitness tips directly in your inbox.
        </p>

        <div className="mx-auto mt-10 flex max-w-xl flex-col gap-4 md:flex-row">
          <input
            className="flex-1 rounded-xl border p-4"
            placeholder="Enter your email"
          />

          <button className="rounded-xl bg-green-600 px-8 py-4 text-white">
            Subscribe
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-10 md:flex-row">
          <p className="text-slate-500">
            © 2026 Kaisen Fitness
          </p>

          <div className="flex gap-6 text-slate-500">
            <Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/about">About</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}