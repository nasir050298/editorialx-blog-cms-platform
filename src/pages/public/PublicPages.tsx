import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { ArticleCard } from "../../components/article/ArticleCard";
import { Panel, SectionTitle, StatCard } from "../../components/ui";
import { articles, authors, categories, tags } from "../../data/data";
import { getAuthor } from "../../utils/helpers";

export function ArticlesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Latest");

  const filtered = useMemo(() => {
    return articles
      .filter(
        (article) =>
          (category === "All" || article.category === category) &&
          JSON.stringify(article).toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) =>
        sort === "Most Popular"
          ? b.views - a.views
          : sort === "Shortest Read"
          ? a.readTime - b.readTime
          : b.date.localeCompare(a.date)
      );
  }, [query, category, sort]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle eyebrow="Articles" title="Explore all stories" />

      <Panel className="mb-6 p-4">
        <div className="grid gap-3 lg:grid-cols-4">
          <input
            className="ed-input lg:col-span-2"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles, authors, tags..."
          />

          <select
            className="ed-input"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option>All</option>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            className="ed-input"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option>Latest</option>
            <option>Most Popular</option>
            <option>Shortest Read</option>
          </select>
        </div>
      </Panel>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </main>
  );
}

export function ArticleDetail() {
  const { slug = "" } = useParams();
  const article = articles.find((item) => item.slug === slug) || articles[0];
  const author = getAuthor(article.authorId);

  return (
    <main>
      <div
        className="fixed left-0 top-0 z-50 h-1 bg-edit-orange"
        style={{ width: "72%" }}
      />

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
        <span className="ed-badge">{article.category}</span>

        <h1 className="mt-4 font-serif text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
          {article.title}
        </h1>

        <p className="mt-5 text-lg leading-8 text-stone-600 sm:text-2xl sm:leading-10">
          {article.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap gap-4 text-sm text-stone-500 sm:text-base">
          <span>{author.name}</span>
          <span>{article.date}</span>
          <span>{article.readTime} min read</span>
          <span>{article.views.toLocaleString()} views</span>
        </div>

        <img
          src={article.cover}
          className="mt-8 h-72 w-full rounded-[1.5rem] object-cover shadow-editorial sm:h-96 lg:h-[520px] lg:rounded-[2rem]"
        />
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:px-8 xl:grid-cols-[1fr_280px]">
        <article className="ed-panel article-prose p-5 sm:p-8">
          {article.content.split("\n").map((line, index) =>
            line.startsWith("##") ? (
              <h2 key={index}>{line.replace("## ", "")}</h2>
            ) : line.startsWith(">") ? (
              <blockquote key={index}>{line.replace("> ", "")}</blockquote>
            ) : line.trim() ? (
              <p key={index}>{line}</p>
            ) : null
          )}

          <div className="mt-12 rounded-[1.5rem] bg-edit-orange/10 p-5 sm:p-6">
            <h3 className="text-2xl font-black">Comments</h3>

            <textarea
              className="ed-input mt-4 h-28"
              placeholder="Write a thoughtful comment..."
            />

            <button
              onClick={() => toast.success("Comment submitted for review")}
              className="ed-button mt-4"
            >
              Submit comment
            </button>
          </div>
        </article>

        <aside className="space-y-4 xl:sticky xl:top-28 xl:h-fit">
          <Panel className="p-5">
            <h3 className="font-black">Table of contents</h3>

            <a className="mt-3 block text-stone-600" href="#">
              Introduction
            </a>
            <a className="mt-2 block text-stone-600" href="#">
              Main idea
            </a>
            <a className="mt-2 block text-stone-600" href="#">
              Implementation
            </a>
            <a className="mt-2 block text-stone-600" href="#">
              Conclusion
            </a>
          </Panel>

          <Panel className="p-5">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-edit-ink font-black text-white">
              {author.avatar}
            </span>

            <h3 className="mt-3 text-xl font-black">{author.name}</h3>

            <p className="text-sm text-edit-orange">{author.role}</p>

            <p className="mt-2 text-sm text-stone-500">{author.bio}</p>

            <Link
              to={`/authors/${author.id}`}
              className="ed-button-alt mt-4 w-full"
            >
              View author
            </Link>
          </Panel>
        </aside>
      </section>
    </main>
  );
}

export function CategoriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle eyebrow="Categories" title="Browse by editorial section" />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => {
          const count = articles.filter(
            (article) => article.category === category
          ).length;

          return (
            <Link
              key={category}
              to={`/categories/${category}`}
              className="ed-card p-6 transition hover:-translate-y-1"
            >
              <h3 className="font-serif text-3xl font-black">{category}</h3>

              <p className="mt-2 text-stone-500">
                {count} articles and editorial collections.
              </p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

export function CategoryDetail() {
  const { name = "Technology" } = useParams();
  const list = articles.filter((article) => article.category === name);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle eyebrow="Category" title={name} />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </main>
  );
}

export function TagsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle eyebrow="Tags" title="Explore popular topics" />

      <div className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <Link
            key={tag}
            to={`/tags/${tag}`}
            className="rounded-full bg-edit-paper px-5 py-3 font-black shadow-editorial hover:text-edit-orange"
          >
            #{tag}
          </Link>
        ))}
      </div>
    </main>
  );
}

export function TagDetail() {
  const { name = "React" } = useParams();
  const list = articles.filter((article) => article.tags.includes(name));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle eyebrow="Tag" title={`#${name}`} />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </main>
  );
}

export function AuthorProfile() {
  const { id = "a1" } = useParams();
  const author = authors.find((item) => item.id === id) || authors[0];
  const list = articles.filter((article) => article.authorId === author.id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <Panel className="p-5 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <span className="grid h-24 w-24 place-items-center rounded-full bg-edit-ink text-3xl font-black text-white sm:h-28 sm:w-28 sm:text-4xl">
            {author.avatar}
          </span>

          <div>
            <h1 className="font-serif text-4xl font-black sm:text-5xl">
              {author.name}
            </h1>

            <p className="mt-2 font-black text-edit-orange">{author.role}</p>

            <p className="mt-3 max-w-2xl text-stone-600">{author.bio}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatCard label="Followers" value={author.followers.toLocaleString()} />
          <StatCard label="Articles" value={String(author.articles)} />
          <StatCard label="Views" value={author.views.toLocaleString()} />
        </div>
      </Panel>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </main>
  );
}

export function SearchPage() {
  return <ArticlesPage />;
}

export function Newsletter() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle
        eyebrow="Newsletter"
        title="Subscribe to the weekly editorial briefing"
      />

      <Panel className="p-5 sm:p-8">
        <input className="ed-input" placeholder="Email address" />

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["Technology", "AI", "Design", "Business"].map((topic) => (
            <label
              key={topic}
              className="rounded-2xl border border-edit-line p-4"
            >
              <input type="checkbox" className="mr-2" />
              {topic}
            </label>
          ))}
        </div>

        <select className="ed-input mt-4">
          <option>Weekly</option>
          <option>Daily</option>
          <option>Monthly</option>
        </select>

        <button
          onClick={() => toast.success("Subscribed successfully")}
          className="ed-button mt-4"
        >
          Subscribe
        </button>
      </Panel>
    </main>
  );
}

export function About() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle
        eyebrow="About"
        title="A modern publishing frontend"
        text="EditorialX demonstrates article UX, CMS workflows, search, author pages, newsletter UI, analytics, and admin management."
      />
    </main>
  );
}

export function Contact() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
      <SectionTitle eyebrow="Contact" title="Send a message to the editorial desk" />

      <Panel className="p-5 sm:p-6">
        <input className="ed-input mb-3" placeholder="Name" />
        <input className="ed-input mb-3" placeholder="Email" />

        <textarea className="ed-input h-36" placeholder="Message" />

        <button
          onClick={() => toast.success("Message sent")}
          className="ed-button mt-4"
        >
          Send Message
        </button>
      </Panel>
    </main>
  );
}