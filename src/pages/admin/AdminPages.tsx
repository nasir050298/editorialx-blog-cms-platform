import { useMemo, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable
} from "@tanstack/react-table";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import toast from "react-hot-toast";
import {
  Archive,
  CheckCircle2,
  FileText,
  Image,
  Mail,
  MessageSquareWarning,
  Plus,
  Save,
  Search,
  Send,
  Settings,
  Trash2
} from "lucide-react";

import { articles as seedArticles, authors, categories, tags, comments, viewsData } from "../../data/data";
import { useCMSStore } from "../../store/cmsStore";
import { Article } from "../../types";
import { Panel, SectionTitle, StatCard, StatusBadge } from "../../components/ui";
import { estimateReadingTime, getAuthor } from "../../utils/helpers";

export function CMSDashboard() {
  const list = useCMSStore((s) => s.articles);

  return (
    <>
      <SectionTitle
        eyebrow="CMS"
        title="Editorial dashboard"
        text="Manage articles, drafts, scheduled posts, pending reviews, comments, newsletter subscribers, and analytics."
      />

      <div className="grid gap-5 md:grid-cols-4 xl:grid-cols-8">
        <StatCard label="Articles" value={String(list.length)} />
        <StatCard label="Published" value={String(list.filter((a) => a.status === "Published").length)} />
        <StatCard label="Drafts" value={String(list.filter((a) => a.status === "Draft").length)} />
        <StatCard label="Scheduled" value={String(list.filter((a) => a.status === "Scheduled").length)} />
        <StatCard label="Pending reviews" value={String(list.filter((a) => a.status === "In Review").length)} />
        <StatCard label="Views" value="128K" />
        <StatCard label="Comments" value="76" />
        <StatCard label="Subscribers" value="6.4K" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <ViewsChart />
        <SubscriberChart />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <Panel className="p-6">
          <h2 className="text-2xl font-black">Recent editorial activity</h2>

          <div className="mt-5 space-y-4">
            {[
              "New draft created by Author Writer",
              "Article submitted for review",
              "Comment flagged for moderation",
              "Newsletter campaign prepared",
              "Post scheduled for next week"
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-edit-ivory p-4 font-bold">
                {item}
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="p-6">
          <h2 className="text-2xl font-black">Editorial workflow</h2>

          <div className="mt-5 grid gap-3">
            {["Draft", "In Review", "Scheduled", "Published", "Archived"].map((status) => (
              <div key={status} className="flex items-center justify-between rounded-2xl bg-edit-ivory p-4">
                <span className="font-black">{status}</span>
                <StatusBadge status={status} />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

export function PostsPage({ status }: { status?: string }) {
  const articles = useCMSStore((s) => s.articles);

  const data = useMemo(() => {
    return articles.filter((article) => !status || article.status === status);
  }, [articles, status]);

  return (
    <>
      <SectionTitle
        eyebrow="Posts"
        title={status ? `${status} posts` : "Posts management"}
        text="Manage article status, authors, categories, views, comments, reading time, and editorial actions."
      />

      <Table data={data} />
    </>
  );
}

export function CreatePost() {
  const [body, setBody] = useState(`## Introduction
Write your article here...

> Add a quote block.

## Main idea
Explain the main content of the article.

## Implementation
Describe the important details, examples, and workflow.

## Conclusion
Finish the article with a clear summary.`);

  const readingTime = estimateReadingTime(body);

  return (
    <>
      <SectionTitle
        eyebrow="Editor"
        title="Create / edit post"
        text="Write articles, edit metadata, preview content, configure SEO, and manage publishing workflow."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Panel className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="ed-input md:col-span-2" placeholder="Article title" defaultValue="New EditorialX Article" />
            <input className="ed-input md:col-span-2" placeholder="Slug" defaultValue="new-editorialx-article" />
            <textarea className="ed-input h-24 md:col-span-2" placeholder="Subtitle / excerpt" defaultValue="A short summary for readers and search engines." />
            <input className="ed-input" placeholder="Cover image URL placeholder" />
            <select className="ed-input">
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
            <input className="ed-input md:col-span-2" placeholder="Tags" defaultValue="React, CMS, Frontend" />
          </div>

          <div className="mt-5">
            <label className="mb-2 block font-black">Markdown-style editor</label>
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              className="ed-input h-80 font-mono text-sm"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={() => toast.success("Draft saved")} className="ed-button-alt">
              <Save size={18} />
              Save Draft
            </button>
            <button onClick={() => toast.success("Submitted for review")} className="ed-button-alt">
              <Send size={18} />
              Submit for Review
            </button>
            <button onClick={() => toast.success("Post published")} className="ed-button">
              <CheckCircle2 size={18} />
              Publish
            </button>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="p-6">
            <h2 className="text-2xl font-black">Post settings</h2>

            <div className="mt-4 space-y-3">
              <select className="ed-input">
                <option>Draft</option>
                <option>In Review</option>
                <option>Scheduled</option>
                <option>Published</option>
              </select>

              <select className="ed-input">
                {authors.map((author) => (
                  <option key={author.id}>{author.name}</option>
                ))}
              </select>

              <input className="ed-input" type="date" />
              <p className="rounded-2xl bg-edit-ivory p-4 font-bold">
                Estimated reading time: {readingTime} min
              </p>
            </div>
          </Panel>

          <Panel className="p-6">
            <h2 className="text-2xl font-black">SEO settings</h2>

            <div className="mt-4 space-y-3">
              <input className="ed-input" placeholder="SEO title" />
              <textarea className="ed-input h-24" placeholder="SEO description" />
              <input className="ed-input" placeholder="Canonical URL" />
              <input className="ed-input" placeholder="Open Graph title" />
              <input className="ed-input" placeholder="Meta keywords" />
            </div>
          </Panel>
        </div>
      </div>

      <Panel className="mt-6 p-6">
        <h2 className="text-2xl font-black">Live preview</h2>

        <div className="article-prose mt-5 max-w-3xl">
          <h2>Introduction</h2>
          <p>
            Write your article here. This preview panel represents the reader-facing article
            layout and helps editors check formatting before publishing.
          </p>

          <blockquote>Add a quote block.</blockquote>

          <h2>Main idea</h2>
          <p>
            Explain the main content of the article with clean typography, comfortable spacing,
            and editorial hierarchy.
          </p>

          <pre>{`const platform = "EditorialX";`}</pre>
        </div>
      </Panel>
    </>
  );
}

export function CommentsModeration() {
  return (
    <>
      <SectionTitle
        eyebrow="Moderation"
        title="Comments moderation"
        text="Review, approve, hide, flag, or delete reader comments."
      />

      <Table data={comments} />
    </>
  );
}

export function Analytics() {
  return (
    <>
      <SectionTitle
        eyebrow="Analytics"
        title="Publication analytics"
        text="Track views, subscribers, comments, top articles, category distribution, and author performance."
      />

      <div className="grid gap-5 md:grid-cols-4">
        <StatCard label="Total views" value="142K" />
        <StatCard label="Unique readers" value="48K" />
        <StatCard label="Avg reading time" value="6m 42s" />
        <StatCard label="Subscribers" value="6.4K" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <ViewsChart />
        <SubscriberChart />
        <CategoryPie />
        <TopArticlesChart />
      </div>
    </>
  );
}

export function NotificationsPage() {
  const { notifications, markRead } = useCMSStore();

  return (
    <>
      <SectionTitle
        eyebrow="Notifications"
        title="Editorial notifications"
        text="Article approvals, flagged comments, new subscribers, scheduled posts, and workflow updates."
      />

      <div className="space-y-4">
        {notifications.map((notification) => (
          <Panel key={notification.id} className="p-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-xl font-black">{notification.title}</p>
                <p className="mt-1 text-stone-600">{notification.message}</p>
                <p className="mt-2 text-sm text-stone-400">
                  {notification.type} • {notification.createdAt}
                </p>
              </div>

              {!notification.read && (
                <button onClick={() => markRead(notification.id)} className="ed-button-alt">
                  Mark as read
                </button>
              )}
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}

export function SimpleCMSPage({ title, type }: { title: string; type: string }) {
  let data: any[] = seedArticles;

  if (type === "categories") {
    data = categories.map((category) => ({
      category,
      articles: seedArticles.filter((article) => article.category === category).length,
      description: `${category} articles and editorial collections`
    }));
  }

  if (type === "tags") {
    data = tags.map((tag) => ({
      tag,
      articles: seedArticles.filter((article) => article.tags.includes(tag)).length
    }));
  }

  if (type === "authors") {
    data = authors;
  }

  if (type === "subscribers") {
    data = [
      { email: "reader@example.com", topics: "Technology, AI", frequency: "Weekly", status: "Active" },
      { email: "builder@example.com", topics: "Programming", frequency: "Monthly", status: "Active" },
      { email: "editor@example.com", topics: "Design, Business", frequency: "Weekly", status: "Active" }
    ];
  }

  return (
    <>
      <SectionTitle
        eyebrow="CMS"
        title={title}
        text="CMS management page with table, filters, actions, and editorial workflow placeholders."
      />

      <Table data={data} />
    </>
  );
}

export function CMSSettings() {
  return (
    <>
      <SectionTitle
        eyebrow="Settings"
        title="Publication settings"
        text="Configure publication profile, approval rules, comments, newsletter, social links, and system settings."
      />

      <Panel className="p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <input className="ed-input" defaultValue="EditorialX Magazine" />
          <input className="ed-input" defaultValue="editorialx@example.com" />
          <select className="ed-input">
            <option>Default language: English</option>
            <option>Default language: Bangla</option>
          </select>
          <select className="ed-input">
            <option>Timezone: Asia/Dhaka</option>
            <option>Timezone: Asia/Tokyo</option>
          </select>
          <select className="ed-input">
            <option>Approval rule: Editor approval required</option>
            <option>Approval rule: Authors can publish</option>
          </select>
          <select className="ed-input">
            <option>Comment moderation: Manual review</option>
            <option>Comment moderation: Auto approve</option>
          </select>
          <input className="ed-input" defaultValue="EditorialX Weekly" />
          <input className="ed-input" placeholder="Social links" />
        </div>

        <button onClick={() => toast.success("Settings saved")} className="ed-button mt-5">
          <Settings size={18} />
          Save Settings
        </button>
      </Panel>

      <Panel className="mt-6 border-red-200 p-6">
        <h2 className="text-2xl font-black text-red-600">Danger zone</h2>
        <p className="mt-2 text-stone-600">
          Export data, reset CMS demo content, or remove publication placeholder.
        </p>
        <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 font-black text-white">
          <Trash2 size={18} />
          Reset demo data
        </button>
      </Panel>
    </>
  );
}

function Table({ data }: { data: any[] }) {
  const columns = useMemo<ColumnDef<any>[]>(() => {
    if (!data.length) return [];

    const sample = data[0];

    let visibleKeys = Object.keys(sample);

    if ("title" in sample && "status" in sample && "views" in sample) {
      visibleKeys = [
        "title",
        "authorId",
        "category",
        "status",
        "views",
        "comments",
        "readTime",
        "updated",
      ];
    }

    if ("commenter" in sample && "text" in sample) {
      visibleKeys = ["commenter", "articleTitle", "text", "status", "date", "likes"];
    }

    if ("email" in sample && "frequency" in sample) {
      visibleKeys = ["email", "topics", "frequency", "status"];
    }

    if ("name" in sample && "role" in sample && "followers" in sample) {
      visibleKeys = ["name", "role", "followers", "articles", "views", "social"];
    }

    return visibleKeys.map((key) => ({
      accessorKey: key,
      header: key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (text) => text.toUpperCase()),
      cell: (info) => {
        const value = info.getValue();

        if (key === "status") {
          return <StatusBadge status={String(value)} />;
        }

        if (key === "authorId") {
          return getAuthor(String(value)).name;
        }

        if (Array.isArray(value)) {
          return (
            <div className="flex max-w-[220px] flex-wrap gap-1">
              {value.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-edit-orange/10 px-2 py-1 text-xs font-bold text-edit-orange"
                >
                  {item}
                </span>
              ))}
            </div>
          );
        }

        return (
          <span className="block max-w-[260px] truncate">
            {String(value)}
          </span>
        );
      },
    }));
  }, [data]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Panel className="overflow-hidden">
      <div className="max-w-full overflow-x-auto">
        <table className="min-w-[980px] table-fixed">
          <thead className="bg-edit-ivory">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="table-th">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}

                <th className="table-th w-[130px]">Actions</th>
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-t border-edit-line transition hover:bg-edit-ivory/70"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="table-td align-top">
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}

                <td className="table-td align-top">
                  <div className="flex gap-2">
                    <button className="rounded-full bg-edit-orange/10 p-2 text-edit-orange">
                      <FileText size={16} />
                    </button>

                    <button className="rounded-full bg-edit-blue/10 p-2 text-edit-blue">
                      <Search size={16} />
                    </button>

                    <button className="rounded-full bg-red-50 p-2 text-red-600">
                      <Archive size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function ViewsChart() {
  return (
    <Panel className="p-6">
      <h2 className="text-2xl font-black">Views over time</h2>

      <div className="mt-5 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={viewsData}>
            <defs>
              <linearGradient id="viewsColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C96A32" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#C96A32" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="views"
              stroke="#C96A32"
              fill="url(#viewsColor)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function SubscriberChart() {
  return (
    <Panel className="p-6">
      <h2 className="text-2xl font-black">Subscriber growth</h2>

      <div className="mt-5 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={viewsData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="subscribers" fill="#315C9C" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function CategoryPie() {
  const data = categories.slice(0, 6).map((category, index) => ({
    name: category,
    value: seedArticles.filter((article) => article.category === category).length + index + 2
  }));

  return (
    <Panel className="p-6">
      <h2 className="text-2xl font-black">Top categories</h2>

      <div className="mt-5 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={105} label>
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={["#C96A32", "#315C9C", "#127C62", "#7A2E3A", "#C89B3C", "#14110F"][index]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function TopArticlesChart() {
  const data = seedArticles.slice(0, 5).map((article) => ({
    title: article.title.slice(0, 18),
    views: article.views
  }));

  return (
    <Panel className="p-6">
      <h2 className="text-2xl font-black">Top articles</h2>

      <div className="mt-5 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="title" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="views" fill="#127C62" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}