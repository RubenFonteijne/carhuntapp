import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faTrash, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { profileApi, brandsApi, spotsApi, usersApi, type Spot, type BrandProgress } from "../api/client";
import LanguageSwitcher from "../components/LanguageSwitcher";
import LoadingSpinner from "../components/LoadingSpinner";

const API_BASE = "";

export default function Profile() {
  const { t, i18n } = useTranslation();
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [totalSpots, setTotalSpots] = useState(0);
  const [followerCount, setFollowerCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [monthlyWinsFirst, setMonthlyWinsFirst] = useState(0);
  const [monthlyWinsSecond, setMonthlyWinsSecond] = useState(0);
  const [monthlyWinsThird, setMonthlyWinsThird] = useState(0);
  const [loading, setLoading] = useState(true);
  const [editUsername, setEditUsername] = useState("");
  const [usernameCheck, setUsernameCheck] = useState<"idle" | "checking" | "available" | "taken" | "invalid">("idle");
  const [editEmail, setEditEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [profileTab, setProfileTab] = useState<"recent" | "brands">("recent");
  const [spotDeleteError, setSpotDeleteError] = useState("");
  const [recentSpots, setRecentSpots] = useState<Spot[]>([]);
  const [brandProgress, setBrandProgress] = useState<BrandProgress[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileSection, setProfileSection] = useState<null | "edit" | "settings">(null);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    if (menuOpen) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [menuOpen]);

  useEffect(() => {
    profileApi.get().then(({ totalSpots: n, followerCount: fc, followingCount: fg, user: profileUser }) => {
      setTotalSpots(n);
      setFollowerCount(fc);
      setFollowingCount(fg);
      setMonthlyWinsFirst(profileUser.monthlyWinsFirst ?? 0);
      setMonthlyWinsSecond(profileUser.monthlyWinsSecond ?? 0);
      setMonthlyWinsThird(profileUser.monthlyWinsThird ?? 0);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  function refreshRecentSpots() {
    spotsApi.list().then(({ spots }) => setRecentSpots(spots)).catch(() => {});
  }

  useEffect(() => {
    refreshRecentSpots();
  }, []);

  useEffect(() => {
    brandsApi.progress().then(setBrandProgress).catch(() => {});
  }, []);

  useEffect(() => {
    if (user) {
      setEditUsername(user.username ?? "");
      setEditEmail(user.email ?? "");
    }
  }, [user]);

  async function checkUsername() {
    const raw = editUsername.trim().toLowerCase();
    if (raw.length < 3) {
      setUsernameCheck("invalid");
      return;
    }
    if (raw === user?.username?.toLowerCase()) {
      setUsernameCheck("idle");
      return;
    }
    setUsernameCheck("checking");
    try {
      const res = await usersApi.checkUsername(raw);
      setUsernameCheck(res.available ? "available" : "taken");
    } catch {
      setUsernameCheck("idle");
    }
  }

  const name = (s: Spot) => (i18n.language === "nl" ? s.model.nameNl : s.model.nameEn);
  const brandName = (s: Spot) => (i18n.language === "nl" ? s.model.brand.nameNl : s.model.brand.nameEn);
  const brandListName = (b: BrandProgress) => (i18n.language === "nl" ? b.nameNl : b.nameEn);

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    setAvatarUploading(true);
    e.target.value = "";
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const updated = await profileApi.uploadAvatar(formData);
      setUser(updated);
    } catch {
      // ignore
    } finally {
      setAvatarUploading(false);
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileError("");
    setProfileSuccess(false);
    if (newPassword && newPassword !== confirmPassword) {
      setProfileError(t("confirmPasswordMismatch"));
      return;
    }
    if (newPassword && newPassword.length < 6) {
      setProfileError(t("passwordMinLength"));
      return;
    }
    setSaving(true);
    try {
      const payload: { username?: string; email?: string; currentPassword?: string; newPassword?: string } = {};
      const normalizedUsername = editUsername.trim().toLowerCase();
      if (normalizedUsername && normalizedUsername !== (user?.username ?? "")) payload.username = normalizedUsername;
      if (editEmail !== (user?.email ?? "")) payload.email = editEmail;
      if (newPassword) {
        payload.currentPassword = currentPassword;
        payload.newPassword = newPassword;
      }
      if (Object.keys(payload).length === 0) {
        setSaving(false);
        return;
      }
      const updated = await profileApi.update(payload);
      setUser(updated);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  }

  if (!user) return null;
  if (loading) return <LoadingSpinner />;

  return (
    <>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>{t("profile")}</h1>
        <div ref={menuRef} style={{ position: "relative" }}>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ padding: "8px" }}
            onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
            aria-expanded={menuOpen}
            aria-haspopup="true"
          >
            <FontAwesomeIcon icon={faGear} style={{ fontSize: "1.25rem" }} />
          </button>
          {menuOpen && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "100%",
                marginTop: "4px",
                minWidth: "180px",
                padding: "4px 0",
                zIndex: 50,
                background: "var(--bg-elevated)",
                borderRadius: "var(--radius)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
              }}
            >
              <button
                type="button"
                className="btn btn-ghost"
                style={{ display: "block", width: "100%", textAlign: "left", justifyContent: "flex-start", padding: "10px 16px", color: "var(--text)" }}
                onClick={() => { setProfileSection("edit"); setMenuOpen(false); }}
              >
                {t("editProfile")}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ display: "block", width: "100%", textAlign: "left", justifyContent: "flex-start", padding: "10px 16px", color: "var(--text)" }}
                onClick={() => { setProfileSection("settings"); setMenuOpen(false); }}
              >
                {t("settings")}
              </button>
              <Link
                to="/achievements"
                className="btn btn-ghost"
                style={{ display: "block", width: "100%", textAlign: "left", justifyContent: "flex-start", padding: "10px 16px", color: "var(--text)", textDecoration: "none" }}
                onClick={() => setMenuOpen(false)}
              >
                {t("achievements")}
              </Link>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ display: "block", width: "100%", textAlign: "left", justifyContent: "flex-start", padding: "10px 16px", color: "var(--text)" }}
                onClick={() => { setLogoutConfirmOpen(true); setMenuOpen(false); }}
              >
                {t("logout")}
              </button>
            </div>
          )}
        </div>
      </header>

      {logoutConfirmOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 200,
            padding: "1rem",
          }}
          onClick={() => setLogoutConfirmOpen(false)}
        >
          <div className="card" style={{ maxWidth: 320 }} onClick={(e) => e.stopPropagation()}>
            <p style={{ margin: 0, marginBottom: "1rem" }}>{t("confirmLogout")}</p>
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
              <button type="button" className="btn btn-ghost" onClick={() => setLogoutConfirmOpen(false)}>
                {t("cancel")}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => { setLogoutConfirmOpen(false); logout(); navigate("/login", { replace: true }); }}
              >
                {t("logout")}
              </button>
            </div>
          </div>
        </div>
      )}

      {profileSection === null && (
        <>
          <div className="card">
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt="" style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
              ) : (
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "1.5rem", flexShrink: 0 }}>
                  {(user.username || user.name || user.email)?.charAt(0)?.toUpperCase() || "?"}
                </div>
              )}
              <div style={{ minWidth: 0, flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: "1.05rem" }}>@{user.username || user.name || user.email || "—"}</p>
                {(monthlyWinsFirst > 0 || monthlyWinsSecond > 0 || monthlyWinsThird > 0) && (
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
                    {monthlyWinsFirst > 0 && (
                      <span title="Monthly challenge wins" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <FontAwesomeIcon icon={faTrophy} style={{ color: "#d4a017" }} />
                        <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{monthlyWinsFirst}</span>
                      </span>
                    )}
                    {monthlyWinsSecond > 0 && (
                      <span title="2nd place" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <FontAwesomeIcon icon={faTrophy} style={{ color: "#c0c0c0" }} />
                        <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{monthlyWinsSecond}</span>
                      </span>
                    )}
                    {monthlyWinsThird > 0 && (
                      <span title="3rd place" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <FontAwesomeIcon icon={faTrophy} style={{ color: "#cd7f32" }} />
                        <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{monthlyWinsThird}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", gap: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>{totalSpots}</p>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("profileStatsSpots")}</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>{followerCount}</p>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("profileStatsFollowers")}</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>{followingCount}</p>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("profileStatsFollowing")}</p>
              </div>
            </div>
          </div>
          {user?.username && (
            <Link
              to={`/${user.username}/droomgarage`}
              className="btn"
              style={{ display: "block", width: "100%", marginTop: "1rem", textAlign: "center", padding: "15px 1rem", boxSizing: "border-box", background: "#FBD06B", color: "#0F0F1A", border: "none" }}
            >
              {t("myDreamGarage")}
            </Link>
          )}
          {spotDeleteError && (
            <p style={{ color: "var(--accent)", marginTop: "1rem", marginBottom: "0.5rem", fontSize: "0.9rem" }}>{spotDeleteError}</p>
          )}
          <div style={{ display: "flex", gap: "4px", marginTop: "1rem", marginBottom: "1rem" }}>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, padding: "10px", fontSize: "0.9rem", color: "#fff", background: profileTab === "recent" ? "var(--bg-elevated)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "var(--radius)" }}
              onClick={() => { setProfileTab("recent"); setSpotDeleteError(""); }}
            >
              {t("recentSpots")}
            </button>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, padding: "10px", fontSize: "0.9rem", color: "#fff", background: profileTab === "brands" ? "var(--bg-elevated)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "var(--radius)" }}
              onClick={() => { setProfileTab("brands"); setSpotDeleteError(""); }}
            >
              {t("perBrand")}
            </button>
          </div>
          {profileTab === "recent" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", rowGap: "8px", columnGap: "8px" }}>
              {recentSpots.length === 0 ? (
                <p style={{ gridColumn: "1 / -1", color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("noSpotsYet")}</p>
              ) : (
                recentSpots.map((spot) => (
                  <div key={spot.id} style={{ position: "relative" }}>
                    <Link to="/spots" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                      <div className="card" style={{ padding: 0, overflow: "hidden", marginBottom: 0 }}>
                        <img
                          src={API_BASE + spot.photoPath}
                          alt=""
                          style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }}
                        />
                        <p style={{ margin: 0, padding: "6px", fontSize: "0.7rem", lineHeight: 1.2 }}>{brandName(spot)} {name(spot)}</p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      aria-label={t("deleteSpot")}
                      style={{ position: "absolute", top: 4, right: 4, zIndex: 2, padding: "6px", minWidth: 0, color: "var(--text-muted)", background: "rgba(0,0,0,0.5)", borderRadius: "50%", cursor: "pointer" }}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={async (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (!confirm(t("deleteSpotConfirm"))) return;
                        try {
                          await spotsApi.delete(spot.id);
                          setRecentSpots((prev) => prev.filter((s) => s.id !== spot.id));
                          setTotalSpots((n) => Math.max(0, n - 1));
                        } catch (err) {
                          setSpotDeleteError(err instanceof Error ? err.message : t("deleteSpot") + " failed");
                        }
                      }}
                    >
                      <FontAwesomeIcon icon={faTrash} style={{ fontSize: "0.875rem" }} />
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {brandProgress.length === 0 ? (
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("noBrands")}</p>
              ) : (
                brandProgress.map((b) => (
                  <Link key={b.id} to={`/spots/brands/${b.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <div className="card">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <strong>{brandListName(b)}</strong>
                        <span style={{ color: b.isComplete ? "var(--success)" : "var(--text-muted)" }}>{b.percentage}%</span>
                      </div>
                      <p style={{ margin: "4px 0 0", fontSize: "0.875rem", color: "var(--text-muted)" }}>{b.spottedCount} / {b.totalModels}</p>
                      <div className="progress-bar">
                        <div className={`progress-bar-fill ${b.isComplete ? "complete" : ""}`} style={{ width: `${b.percentage}%` }} />
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          )}
        </>
      )}

      {profileSection === "edit" && (
        <>
          <button type="button" className="btn btn-ghost" style={{ marginBottom: "1rem" }} onClick={() => setProfileSection(null)}>
            ← {t("profile")}
          </button>
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text-muted)" }}>{t("editProfile")}</h2>
          <form onSubmit={handleSaveProfile} className="card">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "1rem" }}>
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic"
            onChange={handleAvatarChange}
            style={{ display: "none" }}
          />
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="" style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover", marginBottom: "8px" }} />
          ) : (
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "2rem", marginBottom: "8px" }}>
              {(user.username || user.name || user.email)?.charAt(0)?.toUpperCase() || "?"}
            </div>
          )}
          <button
            type="button"
            className="btn btn-ghost"
            style={{ fontSize: "0.875rem" }}
            disabled={avatarUploading}
            onClick={() => avatarInputRef.current?.click()}
          >
            {avatarUploading ? "…" : t("uploadImage")}
          </button>
        </div>
        {profileError && <p style={{ color: "var(--accent)", marginBottom: "0.75rem", fontSize: "0.9rem" }}>{profileError}</p>}
        {profileSuccess && <p style={{ color: "var(--success)", marginBottom: "0.75rem", fontSize: "0.9rem" }}>{t("profileUpdated")}</p>}
        <div className="input-group">
          <label htmlFor="profile-username">{t("username")}</label>
          <input
            id="profile-username"
            type="text"
            value={editUsername}
            onChange={(e) => { setEditUsername(e.target.value); setUsernameCheck("idle"); }}
            onBlur={() => editUsername.trim().length >= 3 && checkUsername()}
            placeholder="bijv. jan_auto"
            style={{ textTransform: "lowercase" }}
          />
          {usernameCheck === "available" && <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "var(--success)" }}>{t("usernameAvailable")}</p>}
          {usernameCheck === "taken" && <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "var(--accent)" }}>{t("usernameTaken")}</p>}
          {usernameCheck === "invalid" && editUsername.trim().length > 0 && <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("usernameRules")}</p>}
        </div>
        <div className="input-group">
          <label htmlFor="profile-email">{t("emailAddress")}</label>
          <input
            id="profile-email"
            type="email"
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
            placeholder={t("emailAddress")}
            required
          />
        </div>
        <p style={{ margin: "0 0 8px", fontSize: "0.875rem", color: "var(--text-muted)" }}>{t("changePassword")}</p>
        <div className="input-group">
          <label htmlFor="profile-current-pw">{t("currentPassword")}</label>
          <input
            id="profile-current-pw"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder={t("currentPassword")}
            autoComplete="current-password"
          />
        </div>
        <div className="input-group">
          <label htmlFor="profile-new-pw">{t("newPassword")}</label>
          <input
            id="profile-new-pw"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder={t("passwordMinLength")}
            autoComplete="new-password"
          />
        </div>
        <div className="input-group">
          <label htmlFor="profile-confirm-pw">{t("confirmPassword")}</label>
          <input
            id="profile-confirm-pw"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder={t("confirmPassword")}
            autoComplete="new-password"
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "…" : t("saveProfile")}
        </button>
      </form>
        </>
      )}

      {profileSection === "settings" && (
        <>
          <button type="button" className="btn btn-ghost" style={{ marginBottom: "1rem" }} onClick={() => setProfileSection(null)}>
            ← {t("profile")}
          </button>
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text-muted)" }}>{t("settings")}</h2>
          <div className="card">
            <p style={{ margin: "0 0 8px", fontSize: "0.875rem", color: "var(--text-muted)" }}>{t("language")}</p>
            <LanguageSwitcher />
          </div>
        </>
      )}
    </>
  );
}
