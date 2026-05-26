import { useMemo, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useCMSStore } from "../../store/cmsStore";
import {
  BarChart3,
  Bell,
  BookOpenText,
  Edit3,
  FileText,
  Folder,
  Home,
  LogOut,
  Menu,
  MessageSquareWarning,
  Newspaper,
  PenTool,
  Settings,
  Tags,
  Users,
  X,
} from "lucide-react";

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const notifications = useCMSStore((state) => state.notifications);

  const unread = useMemo(() => {
    return notifications.filter((notification) => !notification.read).length;
  }, [notifications]);

  const navigate = useNavigate();

  const items = [
    ["Dashboard", "/cms", Home, ["author", "editor", "admin"]],
    ["All Posts", "/cms/posts", Newspaper, ["author", "editor", "admin"]],
    ["Create Post", "/cms/create", PenTool, ["author", "editor", "admin"]],
    ["Drafts", "/cms/drafts", Edit3, ["author", "editor", "admin"]],
    ["Scheduled", "/cms/scheduled", FileText, ["editor", "admin"]],
    ["Categories", "/cms/categories", Folder, ["editor", "admin"]],
    ["Tags", "/cms/tags", Tags, ["editor", "admin"]],
    ["Authors", "/cms/authors", Users, ["editor", "admin"]],
    ["Comments", "/cms/comments", MessageSquareWarning, ["editor", "admin"]],
    ["Subscribers", "/cms/subscribers", Users, ["admin"]],
    ["Analytics", "/cms/analytics", BarChart3, ["editor", "admin"]],
    ["Notifications", "/cms/notifications", Bell, ["author", "editor", "admin"]],
    ["Settings", "/cms/settings", Settings, ["admin"]],
  ].filter((item: any) => item[3].includes(user?.role || "reader"));

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-edit-ivory">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-80 border-r border-edit-line bg-edit-ink text-white lg:flex lg:flex-col">
        <SidebarContent
          user={user}
          items={items}
          unread={unread}
          onLogout={handleLogout}
        />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          <aside className="relative flex h-full w-80 max-w-[85vw] flex-col border-r border-edit-line bg-edit-ink text-white shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>

            <SidebarContent
              user={user}
              items={items}
              unread={unread}
              onLogout={handleLogout}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      <main className="lg:pl-80">
        <header className="sticky top-0 z-30 border-b border-edit-line bg-edit-ivory/90 p-4 backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="rounded-2xl bg-edit-ink p-3 text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>

              <div className="min-w-0">
                <p className="truncate text-2xl font-black">Editorial CMS</p>
                <p className="text-sm text-stone-500">
                  Drafts, reviews, publishing, comments, newsletter, analytics.
                </p>
              </div>
            </div>

            <button onClick={handleLogout} className="ed-button hidden sm:inline-flex lg:hidden">
              Logout
            </button>
          </div>
        </header>

        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function SidebarContent({
  user,
  items,
  unread,
  onLogout,
  onNavigate,
}: {
  user: any;
  items: any[];
  unread: number;
  onLogout: () => void;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="shrink-0 p-5">
        <div className="flex items-center gap-3">
          <span className="rounded-2xl bg-edit-orange p-3">
            <BookOpenText />
          </span>

          <div>
            <p className="font-serif text-3xl font-black leading-none">
              EditorialX
            </p>
            <p className="mt-1 text-xs font-black uppercase tracking-[0.25em] text-edit-orange">
              CMS Studio
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/10 p-5">
          <p className="font-black">{user?.name || "Admin Manager"}</p>
          <p className="mt-1 capitalize text-edit-orange">
            {user?.role || "admin"} access
          </p>
        </div>
      </div>

      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-5 pb-6">
        {items.map(([label, to, Icon]: any) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/cms"}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black ${
                isActive
                  ? "bg-edit-orange text-white"
                  : "text-stone-300 hover:bg-white/10"
              }`
            }
          >
            <Icon size={18} />

            <span>{label}</span>

            {label === "Notifications" && unread > 0 && (
              <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                {unread}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/10 p-5">
        <button
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500/20 px-4 py-3 font-black text-red-100 transition hover:bg-red-500 hover:text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );
}