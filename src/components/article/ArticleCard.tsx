import { Bookmark, Clock, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { Article } from "../../types";
import { getAuthor, formatNumber } from "../../utils/helpers";
import { useCMSStore } from "../../store/cmsStore";

export function ArticleCard({
  article,
  large = false,
}: {
  article: Article;
  large?: boolean;
}) {
  const author = getAuthor(article.authorId);
  const { saved, toggleSave } = useCMSStore();

  return (
    <article
      className={`ed-card overflow-hidden transition hover:-translate-y-1 ${
        large ? "xl:grid xl:grid-cols-2" : ""
      }`}
    >
      <Link to={`/articles/${article.slug}`} className="block">
        <img
          src={article.cover}
          loading="lazy"
          className={`w-full object-cover ${
            large ? "h-72 sm:h-80 xl:h-full xl:min-h-80" : "h-52 sm:h-56"
          }`}
        />
      </Link>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="ed-badge">{article.category}</span>

          <button
            onClick={() => toggleSave(article.id)}
            className={`rounded-full p-2 ${
              saved.includes(article.id)
                ? "bg-edit-orange text-white"
                : "bg-edit-orange/10 text-edit-orange"
            }`}
          >
            <Bookmark size={18} />
          </button>
        </div>

        <Link to={`/articles/${article.slug}`}>
          <h2
            className={`mt-4 font-serif font-black leading-tight hover:text-edit-orange ${
              large ? "text-3xl sm:text-4xl xl:text-5xl" : "text-2xl"
            }`}
          >
            {article.title}
          </h2>
        </Link>

        <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
          {article.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-stone-500">
          <span>{author.name}</span>

          <span className="flex items-center gap-1">
            <Clock size={15} />
            {article.readTime} min
          </span>

          <span className="flex items-center gap-1">
            <Eye size={15} />
            {formatNumber(article.views)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}