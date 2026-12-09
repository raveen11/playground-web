"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { api, type BoardData, type CompanyUser } from "@/lib/apiClient";
import { useWebSocket } from "@/components/WebSocketProvider";

export type RepoStatus = "ready" | "running" | "attention";
export type RepoVisibility = "public" | "private";
export type AnalysisProfile = "architecture" | "full" | "quick";

export interface RepositoryItem {
  id: string;
  name: string;
  owner: string;
  fullName: string;
  url: string;
  description: string;
  branch: string;
  language: string;
  visibility: RepoVisibility;
  status: RepoStatus;
  healthScore: number;
  profile: AnalysisProfile;
  lastAnalyzedAt: string;
  issuesCount: number;
}

export interface CreateRepositoryInput {
  urlOrSlug: string;
  branch?: string;
  visibility?: RepoVisibility;
  description?: string;
  language?: string;
  profile?: AnalysisProfile;
}

export interface WorkspaceSettings {
  workspaceName: string;
  defaultBranch: string;
  workspaceDescription: string;
  githubHandle: string;
  autoSyncOnPush: boolean;
  includePrivateRepos: boolean;
  analysisProfile: AnalysisProfile;
  notifyOnReady: boolean;
  notifyOnAttention: boolean;
  weeklyDigest: boolean;
}

export interface WorkspaceOption {
  id: string;
  name: string;
  kind: "default" | "board";
}

interface PlaygroundContextValue {
  user: CompanyUser;
  boards: BoardData[];
  companyUsers: CompanyUser[];
  workspaces: WorkspaceOption[];
  selectedWorkspaceId: string;
  setSelectedWorkspaceId: (id: string) => void;
  activeWorkspaceName: string;
  repositories: RepositoryItem[];
  addRepository: (input: CreateRepositoryInput) => RepositoryItem;
  rerunAnalysis: (id: string) => void;
  removeRepository: (id: string) => void;
  settings: WorkspaceSettings;
  updateSettings: (partial: Partial<WorkspaceSettings>) => void;
  resetWorkspaceData: () => void;
  wsConnected: boolean;
  onLogout: () => Promise<void>;
}

const PlaygroundContext = createContext<PlaygroundContextValue | null>(null);

function createDefaultSettings(user: CompanyUser): WorkspaceSettings {
  const handle = user.name.trim().replace(/\s+/g, "").toLowerCase() || "workspace";
  return {
    workspaceName: `${user.name} Workspace`,
    defaultBranch: "main",
    workspaceDescription:
      "Track repository architecture health, active reviews, and engineering workflows.",
    githubHandle: handle,
    autoSyncOnPush: true,
    includePrivateRepos: false,
    analysisProfile: "architecture",
    notifyOnReady: true,
    notifyOnAttention: true,
    weeklyDigest: false,
  };
}

function createInitialRepositories(user: CompanyUser): RepositoryItem[] {
  const owner = user.name.trim().replace(/\s+/g, "").toLowerCase() || "workspace";
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

  return [
    {
      id: "repo-multiplayer-kanban",
      name: "multiplayer-kanban",
      owner,
      fullName: `${owner}/multiplayer-kanban`,
      url: `https://github.com/${owner}/multiplayer-kanban`,
      description:
        "Realtime collaborative Kanban board, WebSocket room hub, code canvas, and RAG intelligence workspace.",
      branch: "main",
      language: "TypeScript",
      visibility: "public",
      status: "ready",
      healthScore: 94,
      profile: "architecture",
      lastAnalyzedAt: oneHourAgo,
      issuesCount: 0,
    },
    {
      id: "repo-architecture-lens",
      name: "architecture-lens",
      owner,
      fullName: `${owner}/architecture-lens`,
      url: `https://github.com/${owner}/architecture-lens`,
      description:
        "Repository architecture inspector, dependency mapper, and workspace diagnostics pipeline.",
      branch: "main",
      language: "Next.js",
      visibility: "public",
      status: "ready",
      healthScore: 91,
      profile: "full",
      lastAnalyzedAt: oneDayAgo,
      issuesCount: 0,
    },
  ];
}

function parseRepoSlug(
  raw: string,
  fallbackOwner: string,
): { owner: string; name: string; fullName: string; url: string } {
  const trimmed = raw.trim().replace(/\.git$/i, "").replace(/\/+$/, "");

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const parsed = new URL(trimmed);
      const segments = parsed.pathname.split("/").filter(Boolean);
      const owner = segments[0] || fallbackOwner;
      const name = segments[1] || "repository";
      return {
        owner,
        name,
        fullName: `${owner}/${name}`,
        url: `https://github.com/${owner}/${name}`,
      };
    } catch {
      // Fall through to slug parsing
    }
  }

  const parts = trimmed.split("/").filter(Boolean);
  if (parts.length >= 2) {
    const owner = parts[0];
    const name = parts[1];
    return {
      owner,
      name,
      fullName: `${owner}/${name}`,
      url: `https://github.com/${owner}/${name}`,
    };
  }

  const cleanName = (parts[0] || "new-repository").replace(/[^a-zA-Z0-9._-]/g, "-");
  return {
    owner: fallbackOwner,
    name: cleanName,
    fullName: `${fallbackOwner}/${cleanName}`,
    url: `https://github.com/${fallbackOwner}/${cleanName}`,
  };
}

export function PlaygroundProvider({
  user,
  children,
}: {
  user: CompanyUser;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { connected: wsConnected } = useWebSocket();

  const storagePrefix = `playground-web:playground:${user.id}`;
  const legacyPrefix = `repolens:playground:${user.id}`;
  const reposStorageKey = `${storagePrefix}:repositories`;
  const settingsStorageKey = `${storagePrefix}:settings`;

  const [boards, setBoards] = useState<BoardData[]>([]);
  const [companyUsers, setCompanyUsers] = useState<CompanyUser[]>([]);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string>("default");

  const [repositories, setRepositories] = useState<RepositoryItem[]>(() =>
    createInitialRepositories(user),
  );
  const [settings, setSettings] = useState<WorkspaceSettings>(() =>
    createDefaultSettings(user),
  );
  const [hydratedStorage, setHydratedStorage] = useState(false);

  // Hydrate persisted client state for repositories & settings
  useEffect(() => {
    try {
      const savedRepos =
        window.localStorage.getItem(reposStorageKey) ??
        window.localStorage.getItem(`${legacyPrefix}:repositories`);
      if (savedRepos) {
        const parsed = JSON.parse(savedRepos) as RepositoryItem[];
        if (Array.isArray(parsed)) {
          setRepositories(parsed);
        }
      }
    } catch {
      // Keep default seeded repositories
    }

    try {
      const savedSettings =
        window.localStorage.getItem(settingsStorageKey) ??
        window.localStorage.getItem(`${legacyPrefix}:settings`);
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings) as Partial<WorkspaceSettings>;
        setSettings((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Keep default settings
    }

    setHydratedStorage(true);
  }, [legacyPrefix, reposStorageKey, settingsStorageKey]);

  useEffect(() => {
    if (!hydratedStorage) return;
    try {
      window.localStorage.setItem(reposStorageKey, JSON.stringify(repositories));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydratedStorage, reposStorageKey, repositories]);

  useEffect(() => {
    if (!hydratedStorage) return;
    try {
      window.localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydratedStorage, settings, settingsStorageKey]);

  // Fetch boards & team members from backend
  useEffect(() => {
    let cancelled = false;

    async function loadWorkspaceMeta() {
      try {
        const boardList = await api.boards.list();
        if (!cancelled) {
          setBoards(boardList);
        }
      } catch {
        // Silently ignore if boards fail to load
      }

      try {
        const users = await api.company.listUsers();
        if (!cancelled) {
          setCompanyUsers(users);
        }
      } catch {
        // Non-admin users may not have access to list all company users
      }
    }

    loadWorkspaceMeta();
    return () => {
      cancelled = true;
    };
  }, [user.id]);

  const workspaces = useMemo<WorkspaceOption[]>(() => {
    const base: WorkspaceOption[] = [
      {
        id: "default",
        name: settings.workspaceName || `${user.name} Workspace`,
        kind: "default",
      },
    ];
    for (const board of boards) {
      base.push({
        id: `board:${board.id}`,
        name: board.name,
        kind: "board",
      });
    }
    return base;
  }, [boards, settings.workspaceName, user.name]);

  const activeWorkspaceName = useMemo(() => {
    const match = workspaces.find((w) => w.id === selectedWorkspaceId);
    return match?.name ?? settings.workspaceName;
  }, [selectedWorkspaceId, settings.workspaceName, workspaces]);

  const addRepository = useCallback(
    (input: CreateRepositoryInput): RepositoryItem => {
      const slug = parseRepoSlug(
        input.urlOrSlug,
        settings.githubHandle || user.name,
      );
      const id = `repo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      const newRepo: RepositoryItem = {
        id,
        name: slug.name,
        owner: slug.owner,
        fullName: slug.fullName,
        url: slug.url,
        description:
          input.description?.trim() ||
          `Tracked repository ${slug.fullName} connected to ${activeWorkspaceName}.`,
        branch: input.branch?.trim() || settings.defaultBranch || "main",
        language: input.language?.trim() || "TypeScript",
        visibility: input.visibility ?? "public",
        status: "running",
        healthScore: 88,
        profile: input.profile ?? settings.analysisProfile,
        lastAnalyzedAt: new Date().toISOString(),
        issuesCount: 0,
      };

      setRepositories((prev) => [newRepo, ...prev]);

      // Transition simulated analysis from running -> ready after a short delay
      window.setTimeout(() => {
        setRepositories((prev) =>
          prev.map((repo) =>
            repo.id === id
              ? {
                  ...repo,
                  status: "ready",
                  healthScore: 92,
                  lastAnalyzedAt: new Date().toISOString(),
                }
              : repo,
          ),
        );
      }, 3200);

      return newRepo;
    },
    [
      activeWorkspaceName,
      settings.analysisProfile,
      settings.defaultBranch,
      settings.githubHandle,
      user.name,
    ],
  );

  const rerunAnalysis = useCallback((id: string) => {
    setRepositories((prev) =>
      prev.map((repo) =>
        repo.id === id ? { ...repo, status: "running" } : repo,
      ),
    );

    window.setTimeout(() => {
      setRepositories((prev) =>
        prev.map((repo) =>
          repo.id === id
            ? {
                ...repo,
                status: "ready",
                healthScore: Math.min(99, Math.max(85, repo.healthScore + 1)),
                lastAnalyzedAt: new Date().toISOString(),
              }
            : repo,
        ),
      );
    }, 2200);
  }, []);

  const removeRepository = useCallback((id: string) => {
    setRepositories((prev) => prev.filter((repo) => repo.id !== id));
  }, []);

  const updateSettings = useCallback((partial: Partial<WorkspaceSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetWorkspaceData = useCallback(() => {
    const initialRepos = createInitialRepositories(user);
    const defaultSettings = createDefaultSettings(user);
    setRepositories(initialRepos);
    setSettings(defaultSettings);
    try {
      window.localStorage.removeItem(reposStorageKey);
      window.localStorage.removeItem(settingsStorageKey);
    } catch {
      // Ignore storage errors
    }
  }, [reposStorageKey, settingsStorageKey, user]);

  const onLogout = useCallback(async () => {
    try {
      await api.auth.logout();
    } catch {
      // Ignore logout network error
    }
    router.replace("/login");
    router.refresh();
  }, [router]);

  const value = useMemo<PlaygroundContextValue>(
    () => ({
      user,
      boards,
      companyUsers,
      workspaces,
      selectedWorkspaceId,
      setSelectedWorkspaceId,
      activeWorkspaceName,
      repositories,
      addRepository,
      rerunAnalysis,
      removeRepository,
      settings,
      updateSettings,
      resetWorkspaceData,
      wsConnected,
      onLogout,
    }),
    [
      activeWorkspaceName,
      addRepository,
      boards,
      companyUsers,
      onLogout,
      removeRepository,
      repositories,
      rerunAnalysis,
      resetWorkspaceData,
      selectedWorkspaceId,
      settings,
      updateSettings,
      user,
      workspaces,
      wsConnected,
    ],
  );

  return (
    <PlaygroundContext.Provider value={value}>
      {children}
    </PlaygroundContext.Provider>
  );
}

export function usePlayground() {
  const ctx = useContext(PlaygroundContext);
  if (!ctx) {
    throw new Error("usePlayground must be used inside PlaygroundProvider");
  }
  return ctx;
}
