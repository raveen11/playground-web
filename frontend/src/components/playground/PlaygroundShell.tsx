"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CompanyUser } from "@/lib/apiClient";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { useTheme } from "@/components/ThemeProvider";
import { PlaygroundProvider, usePlayground } from "./PlaygroundContext";
import {
  IconBrandLogo,
  IconBuilding,
  IconChat,
  IconClose,
  IconDashboardGrid,
  IconDocumentRag,
  IconExternal,
  IconFolderTree,
  IconGamepad,
  IconHome,
  IconKanban,
  IconLogout,
  IconMenu,
  IconMoon,
  IconPaperDoc,
  IconRepoFolder,
  IconSettings,
  IconSubmission,
  IconSun,
  IconUsers,
  IconWhiteboard,
} from "./PlaygroundIcons";

interface NavItem {
  label: string;
  href: string;
  icon: (props: { className?: string }) => React.ReactNode;
  matchExact?: boolean;
  aliases?: string[];
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

function getPageMeta(pathname: string): { title: string; section: string } {
  if (pathname === "/playground") {
    return { title: "Dashboard", section: "Overview" };
  }
  if (pathname.startsWith("/playground/home")) {
    return { title: "Workspace Home", section: "Overview" };
  }
  if (pathname.startsWith("/playground/repositories")) {
    return { title: "Repositories", section: "Overview" };
  }
  if (pathname.startsWith("/playground/submission")) {
    return { title: "Repository Submission", section: "Overview" };
  }
  if (pathname.startsWith("/playground/kanban")) {
    return { title: "Kanban Board", section: "Collaborative Suite" };
  }
  if (pathname.startsWith("/playground/chat")) {
    return { title: "Team Chat", section: "Collaborative Suite" };
  }
  if (pathname.startsWith("/playground/paper")) {
    return { title: "Paper Doc", section: "Collaborative Suite" };
  }
  if (pathname.startsWith("/playground/document") || pathname.startsWith("/document")) {
    return { title: "Document RAG", section: "Collaborative Suite" };
  }
  if (pathname.startsWith("/playground/whiteboard") || pathname.startsWith("/whiteboard")) {
    return { title: "Code Canvas", section: "Collaborative Suite" };
  }
  if (pathname.startsWith("/playground/importer") || pathname.startsWith("/random")) {
    return { title: "Folder Importer", section: "Collaborative Suite" };
  }
  if (pathname.startsWith("/playground/game") || pathname.startsWith("/game")) {
    return { title: "Card Match Lab", section: "Collaborative Suite" };
  }
  if (pathname.startsWith("/playground/team") || pathname.startsWith("/company/users")) {
    return { title: "Team Members", section: "System & Access" };
  }
  if (pathname.startsWith("/playground/companies") || pathname.startsWith("/admin/companies")) {
    return { title: "Companies", section: "System & Access" };
  }
  if (pathname.startsWith("/playground/settings")) {
    return { title: "Settings", section: "System & Access" };
  }
  return { title: "Playground Web", section: "Workspace" };
}

function buildNavGroups(role: string): NavGroup[] {
  const systemItems: NavItem[] = [];

  if (role === "company_admin" || role === "super_admin") {
    systemItems.push({
      label: "Team Members",
      href: "/playground/team",
      aliases: ["/company/users"],
      icon: IconUsers,
      badge: "RBAC",
    });
  }

  if (role === "super_admin") {
    systemItems.push({
      label: "Companies",
      href: "/playground/companies",
      aliases: ["/admin/companies"],
      icon: IconBuilding,
      badge: "Admin",
    });
  }

  systemItems.push({
    label: "Settings",
    href: "/playground/settings",
    icon: IconSettings,
  });

  return [
    {
      title: "Workspace",
      items: [
        {
          label: "Home",
          href: "/playground/home",
          icon: IconHome,
        },
        {
          label: "Dashboard",
          href: "/playground",
          icon: IconDashboardGrid,
          matchExact: true,
        },
        {
          label: "Repositories",
          href: "/playground/repositories",
          icon: IconRepoFolder,
        },
        {
          label: "Submission",
          href: "/playground/submission",
          icon: IconSubmission,
        },
      ],
    },
    {
      title: "Collaborative & Labs",
      items: [
        {
          label: "Kanban",
          href: "/playground/kanban",
          icon: IconKanban,
          badge: "Live",
        },
        {
          label: "Team Chat",
          href: "/playground/chat",
          icon: IconChat,
          badge: "Live",
        },
        {
          label: "Paper Doc",
          href: "/playground/paper",
          icon: IconPaperDoc,
          badge: "Sync",
        },
        {
          label: "Document RAG",
          href: "/playground/document",
          aliases: ["/document"],
          icon: IconDocumentRag,
          badge: "AI",
        },
        {
          label: "Whiteboard",
          href: "/playground/whiteboard",
          aliases: ["/whiteboard"],
          icon: IconWhiteboard,
          badge: "Canvas",
        },
        {
          label: "Folder Importer",
          href: "/playground/importer",
          aliases: ["/random"],
          icon: IconFolderTree,
          badge: "AST",
        },
        {
          label: "Card Match",
          href: "/playground/game",
          aliases: ["/game"],
          icon: IconGamepad,
          badge: "WS",
        },
      ],
    },
    {
      title: "System & Access",
      items: systemItems,
    },
  ];
}

function SidebarContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();
  const {
    user,
    workspaces,
    selectedWorkspaceId,
    setSelectedWorkspaceId,
    wsConnected,
    onLogout,
  } = usePlayground();

  const navGroups = buildNavGroups(user.role);

  const isActiveRoute = (item: NavItem) => {
    if (item.matchExact) {
      return pathname === item.href;
    }
    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
      return true;
    }
    return (
      item.aliases?.some(
        (alias) => pathname === alias || pathname.startsWith(`${alias}/`),
      ) ?? false
    );
  };

  return (
    <div className="flex h-full flex-col justify-between bg-[var(--card)] text-[var(--foreground)]">
      {/* Top Section */}
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Project Brand Header */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--border)] px-4">
          <Link
            href="/playground"
            onClick={onNavigate}
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 text-white shadow-sm shadow-sky-600/20">
              <IconBrandLogo className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                Playground Web
              </div>
              <div className="truncate font-mono text-[10px] text-[var(--muted-dark)]">
                multiplayer-kanban
              </div>
            </div>
          </Link>

          <span
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)]"
            title={wsConnected ? "Realtime WebSocket online" : "WebSocket offline"}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                wsConnected ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <span>v0.1</span>
          </span>
        </div>

        {/* Workspace Switcher */}
        <div className="border-b border-[var(--border-subtle)] px-3.5 py-3">
          <label
            htmlFor="playground-workspace-select"
            className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-dark)]"
          >
            Active Workspace
          </label>
          <select
            id="playground-workspace-select"
            value={selectedWorkspaceId}
            onChange={(e) => setSelectedWorkspaceId(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-xs font-medium text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)]"
          >
            {workspaces.map((ws) => (
              <option
                key={ws.id}
                value={ws.id}
                className="bg-[var(--card)] text-[var(--foreground)]"
              >
                {ws.name}
              </option>
            ))}
          </select>
        </div>

        {/* Scrollable Navigation Groups */}
        <nav
          aria-label="Playground sidebar navigation"
          className="flex-1 overflow-y-auto px-3 py-3 space-y-5"
        >
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <div className="px-2.5 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-dark)]">
                {group.title}
              </div>

              {group.items.map((item) => {
                const active = isActiveRoute(item);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={`group relative flex items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] font-semibold shadow-xs"
                        : "border border-transparent text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          active
                            ? "text-[var(--accent)]"
                            : "text-[var(--muted-dark)] group-hover:text-[var(--foreground)]"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>

                    {item.badge ? (
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${
                          active
                            ? "bg-[var(--accent)]/15 text-[var(--accent)]"
                            : "border border-[var(--border-subtle)] bg-[var(--background)] text-[var(--muted-dark)]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Footer Controls & User Profile */}
      <div className="shrink-0 border-t border-[var(--border)] bg-[var(--surface)]/60 p-3 space-y-2.5">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            onClick={onNavigate}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--muted)] hover:border-[var(--accent-border)] hover:text-[var(--foreground)] transition-colors"
          >
            <span>Portfolio</span>
            <IconExternal className="h-3 w-3" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--muted)] hover:border-[var(--accent-border)] hover:text-[var(--foreground)] transition-colors"
          >
            {isDark ? (
              <>
                <IconSun className="h-3.5 w-3.5 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <IconMoon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] p-2.5 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-indigo-600 text-xs font-bold text-white">
              {user.name.charAt(0).toUpperCase()}
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--card)] bg-emerald-500" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-[var(--foreground)]">
                {user.name}
              </div>
              <div className="truncate font-mono text-[10px] text-[var(--muted-dark)] capitalize">
                {user.role.replace(/_/g, " ")}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
            className="rounded-lg p-1.5 text-[var(--muted)] hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
          >
            <IconLogout className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function PlaygroundLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();
  const { user, settings, wsConnected } = usePlayground();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pageMeta = getPageMeta(pathname);
  const githubHandle = settings.githubHandle || user.name;
  const isFullBleed =
    pathname.startsWith("/playground/whiteboard") ||
    pathname.startsWith("/whiteboard");

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex">
      {/* Subtle ambient background grid matching portfolio */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-45"
      />

      {/* Desktop Docked Sidebar */}
      <aside className="relative z-20 hidden lg:block w-68 shrink-0 border-r border-[var(--border)] bg-[var(--card)]">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] border-r border-[var(--border)] bg-[var(--card)] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-3 top-3 z-20 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              <IconClose className="h-4 w-4" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      ) : null}

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--card)]/90 px-4 sm:px-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] hover:text-[var(--foreground)] lg:hidden"
            >
              <IconMenu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <span className="hidden sm:inline font-mono text-xs text-[var(--muted-dark)]">
                {pageMeta.section}
              </span>
              <span className="hidden sm:inline text-xs text-[var(--muted-dark)]">
                /
              </span>
              <h1 className="truncate text-sm sm:text-base font-semibold tracking-tight text-[var(--foreground)]">
                {pageMeta.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] hover:border-[var(--accent-border)] hover:text-[var(--foreground)] transition-colors"
            >
              <span>Portfolio</span>
              <IconExternal className="h-3 w-3" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] hover:border-[var(--accent-border)] hover:text-[var(--foreground)] transition-colors"
              aria-label="Toggle Theme"
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? (
                <IconSun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <IconMoon className="h-3.5 w-3.5 text-[var(--accent)]" />
              )}
            </button>

            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs">
              <span
                className={`h-2 w-2 rounded-full ${
                  wsConnected ? "bg-emerald-500" : "bg-amber-500"
                }`}
                title={wsConnected ? "WebSocket connected" : "WebSocket offline"}
              />
              <span className="hidden md:inline font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-dark)]">
                WS
              </span>
              <span className="font-medium text-[var(--foreground)] max-w-[110px] truncate">
                {githubHandle}
              </span>
            </div>
          </div>
        </header>

        {/* Active Route Content */}
        <main
          className={
            isFullBleed
              ? "flex-1 p-3 sm:p-4"
              : "flex-1 p-4 sm:p-6 lg:p-8"
          }
        >
          <div className={isFullBleed ? "h-full w-full" : "mx-auto max-w-7xl"}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export function PlaygroundShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      {(user: CompanyUser) => (
        <PlaygroundProvider user={user}>
          <PlaygroundLayoutInner>{children}</PlaygroundLayoutInner>
        </PlaygroundProvider>
      )}
    </AuthGuard>
  );
}
