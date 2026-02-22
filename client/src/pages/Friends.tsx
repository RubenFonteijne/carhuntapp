import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { friendsApi, usersApi, type UserBasic } from "../api/client";

export default function Friends() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [friends, setFriends] = useState<UserBasic[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<UserBasic[]>([]);
  const [searching, setSearching] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    friendsApi.list().then(setFriends).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }
    setSearching(true);
    usersApi.search(searchQuery).then(setSearchResults).catch(() => setSearchResults([])).finally(() => setSearching(false));
  }, [searchQuery]);

  const friendIds = new Set(friends.map((f) => f.id));

  async function toggleFollow(user: UserBasic) {
    const isFollowing = friendIds.has(user.id);
    try {
      if (isFollowing) {
        await friendsApi.unfollow(user.id);
        setFriends((prev) => prev.filter((f) => f.id !== user.id));
      } else {
        await friendsApi.follow(user.id);
        setFriends((prev) => [...prev, user]);
      }
    } catch {}
  }

  function goToProfile(user: UserBasic) {
    if (user.username) navigate("/" + user.username);
  }

  return (
    <>
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>{t("friends")}</h1>
      </header>
      <div className="input-group" style={{ marginBottom: "1.5rem" }}>
        <input
          type="search"
          placeholder={t("searchUsers")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          autoComplete="off"
        />
      </div>
      {searchQuery.trim().length >= 2 && (
        <div style={{ marginBottom: "1.5rem" }}>
          {searching ? (
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("searching")}</p>
          ) : searchResults.length === 0 ? (
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("noSearchResults")}</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: 0, width: "100%" }}>
              {searchResults.map((u) => {
                const isFollowing = friendIds.has(u.id);
                return (
                  <div key={u.id} className="card" style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0, overflow: "hidden", width: "100%", boxSizing: "border-box" }}>
                    <button
                      type="button"
                      style={{ flex: 1, minWidth: 0, textAlign: "left", padding: "8px 0", display: "flex", alignItems: "center", gap: "12px" }}
                      onClick={() => goToProfile(u)}
                      disabled={!u.username}
                    >
                      {u.avatarUrl ? (
                        <img src={u.avatarUrl} alt="" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
                      ) : (
                        <div style={{ width: 44, height: 44, flexShrink: 0, borderRadius: "50%", background: "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "1.25rem" }}>
                          {(u.username || u.name)?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                      )}
                      <span style={{ flex: 1, minWidth: 0, fontWeight: 600, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>@{u.username || u.name || "—"}</span>
                    </button>
                    <button
                      type="button"
                      className={isFollowing ? "btn btn-ghost" : "btn btn-primary"}
                      style={{ flexShrink: 0, width: "auto" }}
                      onClick={(e) => { e.stopPropagation(); toggleFollow(u); }}
                    >
                      {isFollowing ? t("unfollow") : t("follow")}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
      <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem", color: "var(--text-muted)" }}>{t("peopleYouFollow")}</h2>
      {loading ? (
        <p style={{ color: "var(--text-muted)" }}>Loading…</p>
      ) : friends.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("noFriendsYet")}</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {friends.map((u) => (
            <button
              key={u.id}
              type="button"
              className="card"
              style={{ display: "flex", alignItems: "center", gap: "12px", textAlign: "left", width: "100%" }}
              onClick={() => goToProfile(u)}
              disabled={!u.username}
            >
              {u.avatarUrl ? (
                <img src={u.avatarUrl} alt="" style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }} />
              ) : (
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "1.25rem" }}>
                  {(u.username || u.name)?.charAt(0)?.toUpperCase() || "?"}
                </div>
              )}
              <span style={{ flex: 1, fontWeight: 600, color: "#fff" }}>@{u.username || u.name || "—"}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
