import { Link } from "react-router-dom";
import { ArticleCard } from "../../components/article/ArticleCard";
import { SectionTitle, Panel } from "../../components/ui";
import { articles, authors, categories, tags } from "../../data/data";

export default function Home() {
  const featured = articles.find((article) => article.featured) || articles[0];
  const sideArticles = articles
    .filter((article) => article.id !== featured.id)
    .slice(0, 2);

  const editorPicks = articles
    .filter((article) => article.editorPick)
    .concat(articles)
    .slice(0, 6);

  return (
    <>
      <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 xl:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
            <ArticleCard article={featured} large />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
              {sideArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/categories/${category}`}
                className="rounded-full border border-edit-line bg-white px-4 py-2 text-sm font-black hover:border-edit-orange hover:text-edit-orange"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Editor's picks"
            title="Stories, insights, and ideas for modern digital builders."
            text="EditorialX is a modern content publishing platform for articles, essays, tutorials, interviews, and editorial collections."
          />

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {editorPicks.map((article, index) => (
              <ArticleCard key={`${article.id}-${index}`} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 xl:grid-cols-2">
            <Panel className="p-5 sm:p-8">
              <h2 className="font-serif text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Join the weekly editorial briefing.
              </h2>

              <p className="mt-4 text-stone-600">
                Get technology, design, AI, programming, and business stories
                every week.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input className="ed-input" placeholder="Email address" />
                <button className="ed-button shrink-0">Subscribe</button>
              </div>
            </Panel>

            <Panel className="p-5 sm:p-8">
              <h3 className="text-2xl font-black">Popular tags</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/tags/${tag}`}
                    className="rounded-full bg-edit-orange/10 px-4 py-2 text-sm font-bold text-edit-orange"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 xl:py-12">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Featured authors"
            title="Meet the voices behind the publication"
          />

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {authors.map((author) => (
              <Link
                to={`/authors/${author.id}`}
                key={author.id}
                className="ed-card p-6 text-center transition hover:-translate-y-1"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-edit-ink text-xl font-black text-white">
                  {author.avatar}
                </span>

                <h3 className="mt-4 text-xl font-black">{author.name}</h3>

                <p className="text-sm text-edit-orange">{author.role}</p>

                <p className="mt-2 text-sm text-stone-500">
                  {author.articles} articles •{" "}
                  {author.followers.toLocaleString()} followers
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}