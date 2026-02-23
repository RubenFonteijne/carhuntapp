import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../context/AuthContext";
import { usersApi } from "../api/client";
import LoadingSpinner from "../components/LoadingSpinner";

const API_BASE = "";

type ProfileSpot = {
  id: string;
  photoPath: string;
  year: number | null;
  location: string | null;
  model: { id?: string; nameNl: string; nameEn: string; brand: { nameNl: string; nameEn: string; slug: string } };
};

type BrandProgressItem = {
  id: string;
  slug: string;
  nameNl: string;
  nameEn: string;
  totalModels: number;
  spottedCount: number;
  percentage: number;
  isComplete: boolean;
};

export default function UserProfile() {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser } = useAuth();
  const { t, i18n } = useTranslation();
  const [profile, setProfile] = useState<{
    user: { id: string; username: string | null; name: string | null; avatarUrl: string | null; monthlyWinsFirst?: number; monthlyWinsSecond?: number; monthlyWinsThird?: number };
    totalSpots: number;
    followerCount: number;
    followingCount: number;
    featuredSpots: ProfileSpot[];
    recentSpots: ProfileSpot[];
    brandProgress: BrandProgressItem[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileTab, setProfileTab] = useState<"recent" | "brands">("recent");

  useEffect(() => {
    if (!username) return;
    usersApi.getProfile(username).then(setProfile).catch(() => setProfile(null)).finally(() => setLoading(false));
  }, [username]);

  if (username && currentUser?.username && username.toLowerCase() === currentUser.username.toLowerCase()) {
    return <Navigate to={`/${username}`} replace />;
  }

  const name = (s: ProfileSpot) => (i18n.language === "nl" ? s.model.nameNl : s.model.nameEn);
  const brandName = (s: ProfileSpot) => (i18n.language === "nl" ? s.model.brand.nameNl : s.model.brand.nameEn);
  const brandListName = (b: BrandProgressItem) => (i18n.language === "nl" ? b.nameNl : b.nameEn);

  if (loading) return <LoadingSpinner />;
  if (!profile) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: "2rem", textAlign: "center" }}>
        <h1 className="app-logo" style={{ margin: "0 0 1.5rem", fontSize: "1.75rem" }}>{t("appName")}</h1>
        <p style={{ margin: 0, color: "var(--text-muted)" }}>{t("userNotFound")}</p>
      </div>
    );
  }

  return (
    <>
      <header style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
        <Link to="/friends" className="btn btn-ghost"><FontAwesomeIcon icon={faArrowLeft} /></Link>
        <h1 style={{ margin: 0, fontSize: "1.5rem", flex: 1 }}>{profile.user.username || profile.user.name || "Profiel"}</h1>
      </header>
      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
          {profile.user.avatarUrl ? (
            <img src={profile.user.avatarUrl} alt="" style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
          ) : (
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "1.5rem", flexShrink: 0 }}>
              {(profile.user.username || profile.user.name)?.charAt(0)?.toUpperCase() || "?"}
            </div>
          )}
          <div style={{ minWidth: 0, flex: 1 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: "1.05rem" }}>@{profile.user.username || profile.user.name || "—"}</p>
            {((profile.user.monthlyWinsFirst ?? 0) > 0 || (profile.user.monthlyWinsSecond ?? 0) > 0 || (profile.user.monthlyWinsThird ?? 0) > 0) && (
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
                {(profile.user.monthlyWinsFirst ?? 0) > 0 && (
                  <span title="Monthly challenge wins" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <FontAwesomeIcon icon={faTrophy} style={{ color: "#d4a017" }} />
                    <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{profile.user.monthlyWinsFirst}</span>
                  </span>
                )}
                {(profile.user.monthlyWinsSecond ?? 0) > 0 && (
                  <span title="2nd place" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <FontAwesomeIcon icon={faTrophy} style={{ color: "#c0c0c0" }} />
                    <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{profile.user.monthlyWinsSecond}</span>
                  </span>
                )}
                {(profile.user.monthlyWinsThird ?? 0) > 0 && (
                  <span title="3rd place" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <FontAwesomeIcon icon={faTrophy} style={{ color: "#cd7f32" }} />
                    <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{profile.user.monthlyWinsThird}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", gap: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>{profile.totalSpots}</p>
            <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("profileStatsSpots")}</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>{profile.followerCount}</p>
            <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("profileStatsFollowers")}</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>{profile.followingCount}</p>
            <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("profileStatsFollowing")}</p>
          </div>
        </div>
      </div>
      {profile.user.username && (
        <Link
          to={`/${profile.user.username}/droomgarage`}
          className="btn"
          style={{ display: "block", width: "100%", marginTop: "1rem", textAlign: "center", padding: "15px 1rem", boxSizing: "border-box", background: "#FBD06B", color: "#0F0F1A", border: "none" }}
        >
          {t("viewDreamGarage")}
        </Link>
      )}
      <div style={{ display: "flex", gap: "4px", marginTop: "1.5rem", marginBottom: "1rem" }}>
        <button
          type="button"
          className="btn"
          style={{ flex: 1, padding: "10px", fontSize: "0.9rem", color: "#fff", background: profileTab === "recent" ? "var(--bg-elevated)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "var(--radius)" }}
          onClick={() => setProfileTab("recent")}
        >
          {t("recentSpots")}
        </button>
        <button
          type="button"
          className="btn"
          style={{ flex: 1, padding: "10px", fontSize: "0.9rem", color: "#fff", background: profileTab === "brands" ? "var(--bg-elevated)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "var(--radius)" }}
          onClick={() => setProfileTab("brands")}
        >
          {t("perBrand")}
        </button>
      </div>
      {profileTab === "recent" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", rowGap: "8px", columnGap: "8px" }}>
          {profile.recentSpots.length === 0 ? (
            <p style={{ gridColumn: "1 / -1", color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("noSpotsYet")}</p>
          ) : (
            profile.recentSpots.map((spot) => (
              <Link
                key={spot.id}
                to={profile.user.username ? `/${profile.user.username}/brands/${spot.model.brand.slug}#model-${spot.model.id}` : "#"}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" style={{ padding: 0, overflow: "hidden", aspectRatio: "1", marginBottom: 0 }}>
                  <img
                    src={API_BASE + spot.photoPath}
                    alt={`${brandName(spot)} ${name(spot)}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              </Link>
            ))
          )}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {profile.brandProgress.length === 0 ? (
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("noBrands")}</p>
          ) : (
            profile.brandProgress.map((b) => (
              <Link key={b.id} to={profile.user.username ? `/${profile.user.username}/brands/${b.slug}` : `/spots/brands/${b.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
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
  );
}
