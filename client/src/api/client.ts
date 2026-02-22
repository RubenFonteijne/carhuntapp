const API_BASE = "";

function getToken(): string | null {
  return localStorage.getItem("token");
}

type ApiOptions = Omit<RequestInit, "body"> & { body?: unknown };

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const { body, ...rest } = options;
  const headers: HeadersInit = {
    ...(rest.headers as Record<string, string>),
  };
  if (body !== undefined && !(body instanceof FormData)) {
    (headers as Record<string, string>)["Content-Type"] = "application/json";
  }
  const token = getToken();
  if (token) {
    (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }
  const fetchBody: BodyInit | undefined =
    body instanceof FormData ? body : body !== undefined ? JSON.stringify(body) : undefined;
  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers,
    body: fetchBody,
  });
  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth-logout"));
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export type User = { id: string; email: string; username: string | null; name: string | null; avatarUrl: string | null; isPremium: boolean };

export const authApi = {
  register: (email: string, password: string, username: string) =>
    api<{ token: string; user: User }>("/api/auth/register", { method: "POST", body: { email, password, username } }),
  login: (email: string, password: string) =>
    api<{ token: string; user: User }>("/api/auth/login", { method: "POST", body: { email, password } }),
  me: () => api<User>("/api/auth/me"),
};

export type BrandDetailModel = {
  id: string;
  slug: string;
  nameNl: string;
  nameEn: string;
  bodyType: string | null;
  spotted: boolean;
  spots: { id: string; photoPath: string; likeCount: number; likedByMe: boolean }[];
};

export type BrandDetail = {
  id: string;
  slug: string;
  nameNl: string;
  nameEn: string;
  models: BrandDetailModel[];
  totalModels: number;
  spottedCount: number;
};

export const brandsApi = {
  list: () => api<Brand[]>("/api/brands"),
  progress: () => api<BrandProgress[]>("/api/brands/progress"),
  get: (id: string) => api<BrandDetail>(`/api/brands/${id}`),
};

export type Brand = {
  id: string;
  slug: string;
  nameNl: string;
  nameEn: string;
  models: { id: string; slug: string; nameNl: string; nameEn: string; bodyType: string | null }[];
};

export type BrandProgress = Brand & {
  totalModels: number;
  spottedCount: number;
  percentage: number;
  isComplete: boolean;
};

export type Spot = {
  id: string;
  modelId: string;
  photoPath: string;
  year: number | null;
  location: string | null;
  hasWrapStickers: boolean;
  color: string | null;
  bodyType: string | null;
  dateSpotted: string;
  notes: string | null;
  isFeatured: boolean;
  createdAt: string;
  model: { id: string; nameNl: string; nameEn: string; bodyType: string | null; brand: { nameNl: string; nameEn: string } };
  likeCount?: number;
  likedByMe?: boolean;
};

export const spotsApi = {
  list: (cursor?: string) =>
    api<{ spots: Spot[]; nextCursor: string | null }>(cursor ? `/api/spots?cursor=${cursor}&limit=20` : "/api/spots?limit=20"),
  get: (id: string) => api<Spot>(`/api/spots/${id}`),
  create: (form: FormData) =>
    api<{ spot: Spot; newAchievements: string[] }>("/api/spots", { method: "POST", body: form }),
  setFeatured: (id: string, featured: boolean) =>
    api<{ spot: Spot; newAchievements: string[] }>(`/api/spots/${id}/featured`, { method: "PATCH", body: { featured } }),
  toggleLike: (id: string) =>
    api<{ liked: boolean; likeCount: number }>(`/api/spots/${id}/like`, { method: "POST" }),
  delete: (id: string) => api<void>(`/api/spots/${id}`, { method: "DELETE" }),
  reset: () => api<{ ok: boolean }>("/api/spots/reset", { method: "POST" }),
};

export type FeedItem = {
  id: string;
  userId: string;
  modelId: string;
  photoPath: string;
  year: number | null;
  location: string | null;
  createdAt: string;
  user: { id: string; username: string | null; name: string | null; avatarUrl: string | null };
  model: { nameNl: string; nameEn: string; brand: { nameNl: string; nameEn: string } };
  likeCount: number;
  likedByMe: boolean;
};

export type FeedItemWithSource = FeedItem & { source: "own" | "following" | "popular" | "other" };

export const feedApi = {
  get: () => api<{ feed: FeedItemWithSource[] }>("/api/feed"),
};

export const adsApi = {
  getUrls: () => api<{ urls: string[] }>("/api/ads"),
};

export const profileApi = {
  get: () =>
    api<{ user: User; totalSpots: number; followerCount: number; followingCount: number; featuredSpots: Spot[] }>("/api/profile"),
  update: (data: { username?: string; name?: string; email?: string; avatarUrl?: string; currentPassword?: string; newPassword?: string }) =>
    api<User>("/api/profile", { method: "PATCH", body: data }),
  uploadAvatar: (formData: FormData) =>
    api<User>("/api/profile/avatar", { method: "POST", body: formData }),
  getDreamGarage: () =>
    api<DreamGarageResponse>("/api/profile/dream-garage"),
  updateDreamGarage: (data: { slots: Record<number, string | null> }) =>
    api<{ slots: DreamGarageSlotDto[] }>("/api/profile/dream-garage", { method: "PUT", body: data }),
};

export type Achievement = {
  id: string;
  key: string;
  nameNl: string;
  nameEn: string;
  descriptionNl: string | null;
  descriptionEn: string | null;
  unlocked: boolean;
  unlockedAt: string | null;
};

export const achievementsApi = {
  list: () => api<Achievement[]>("/api/achievements"),
  reset: () => api<{ ok: boolean }>("/api/achievements/reset", { method: "POST" }),
};

export type UserBasic = { id: string; username: string | null; name: string | null; avatarUrl: string | null };

export const friendsApi = {
  list: () => api<UserBasic[]>("/api/friends"),
  follow: (userId: string) => api<UserBasic>("/api/friends/" + userId, { method: "POST" }),
  unfollow: (userId: string) => api<void>("/api/friends/" + userId, { method: "DELETE" }),
};

export const usersApi = {
  checkUsername: (username: string) =>
    api<{ available: boolean; error?: string }>("/api/users/check-username?username=" + encodeURIComponent(username)),
  search: (q: string) => api<UserBasic[]>("/api/users/search?q=" + encodeURIComponent(q)),
  getProfile: (username: string) =>
    api<{
      user: UserBasic;
      totalSpots: number;
      followerCount: number;
      followingCount: number;
      featuredSpots: { id: string; photoPath: string; year: number | null; location: string | null; model: { nameNl: string; nameEn: string; brand: { nameNl: string; nameEn: string; slug: string } } }[];
      recentSpots: { id: string; photoPath: string; year: number | null; location: string | null; model: { id: string; nameNl: string; nameEn: string; brand: { nameNl: string; nameEn: string; slug: string } } }[];
      brandProgress: { id: string; slug: string; nameNl: string; nameEn: string; totalModels: number; spottedCount: number; percentage: number; isComplete: boolean }[];
    }>("/api/users/" + encodeURIComponent(username) + "/profile"),
  getBrandDetail: (username: string, brandSlug: string) =>
    api<BrandDetail>("/api/users/" + encodeURIComponent(username) + "/brands/" + encodeURIComponent(brandSlug)),
  getDreamGarage: (username: string) =>
    api<DreamGarageResponse>("/api/users/" + encodeURIComponent(username) + "/dream-garage"),
};

export type DreamGarageSpotDto = {
  id: string;
  photoPath: string;
  year: number | null;
  location: string | null;
  model: { nameNl: string; nameEn: string; brand: { nameNl: string; nameEn: string } };
};

export type DreamGarageSlotDto = {
  slot: number;
  labelKey: string;
  spot: DreamGarageSpotDto | null;
};

export type DreamGarageResponse = {
  user?: { id: string; username: string | null; name: string | null; avatarUrl: string | null };
  slots: DreamGarageSlotDto[];
  mySpots?: DreamGarageSpotDto[];
};
