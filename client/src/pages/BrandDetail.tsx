import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList, faGrip, faImage, faArrowLeft, faHeart } from "@fortawesome/free-solid-svg-icons";
import { brandsApi, usersApi, spotsApi, type BrandDetail as BrandDetailType, type BrandDetailModel } from "../api/client";
import LoadingSpinner from "../components/LoadingSpinner";

const API_BASE = "";

type ViewMode = "list" | "grid";

function LikeButton({
  spotId,
  likeCount,
  likedByMe,
  onToggle,
  compact,
}: {
  spotId: string;
  likeCount: number;
  likedByMe: boolean;
  onToggle: (spotId: string, liked: boolean, likeCount: number) => void;
  compact?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  async function handleClick() {
    if (loading) return;
    setLoading(true);
    try {
      const res = await spotsApi.toggleLike(spotId);
      onToggle(spotId, res.liked, res.likeCount);
    } finally {
      setLoading(false);
    }
  }
  return (
    <button
      type="button"
      className="btn btn-ghost"
      style={{ padding: compact ? "4px 8px" : "6px 10px", fontSize: compact ? "0.75rem" : "0.875rem" }}
      onClick={handleClick}
      disabled={loading}
      aria-label={likedByMe ? "Unlike" : "Like"}
    >
      <FontAwesomeIcon
        icon={faHeart}
        style={{
          marginRight: "4px",
          color: likedByMe ? "var(--error, #B8FF5F)" : "var(--text-muted)",
          opacity: likedByMe ? 1 : 0.7,
        }}
      />
      {likeCount}
    </button>
  );
}

function ModelCardList({
  model,
  name,
  t,
  API_BASE: base,
  onLikeToggle,
}: {
  model: BrandDetailModel;
  name: string;
  t: (key: string) => string;
  API_BASE: string;
  onLikeToggle: (spotId: string, liked: boolean, likeCount: number) => void;
}) {
  const spot = model.spots[0];
  return (
    <div
      className="card"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        borderLeft: model.spotted ? "4px solid var(--success)" : "4px solid transparent",
      }}
    >
      {model.spotted && spot ? (
        <img
          src={base + spot.photoPath}
          alt=""
          style={{ width: 56, height: 56, borderRadius: "var(--radius)", objectFit: "cover", flexShrink: 0 }}
        />
      ) : (
        <div style={{ width: 56, height: 56, borderRadius: "var(--radius)", background: "var(--bg-elevated)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
          <FontAwesomeIcon icon={faImage} />
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontWeight: 600 }}>{name}</p>
        <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {model.spotted ? `✓ ${t("spotted")}` : t("notSpotted")}
        </p>
      </div>
      {model.spotted && spot && (
        <LikeButton spotId={spot.id} likeCount={spot.likeCount} likedByMe={spot.likedByMe} onToggle={onLikeToggle} compact />
      )}
    </div>
  );
}

function ModelCardGrid({
  model,
  name,
  t,
  API_BASE: base,
  onLikeToggle,
}: {
  model: BrandDetailModel;
  name: string;
  t: (key: string) => string;
  API_BASE: string;
  onLikeToggle: (spotId: string, liked: boolean, likeCount: number) => void;
}) {
  const spot = model.spots[0];
  return (
    <div
      className="card"
      style={{
        padding: 0,
        overflow: "hidden",
        borderTop: model.spotted ? "4px solid var(--success)" : "4px solid transparent",
      }}
    >
      {model.spotted && spot ? (
        <img
          src={base + spot.photoPath}
          alt=""
          style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }}
        />
      ) : (
        <div style={{ width: "100%", aspectRatio: "1", background: "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "2rem" }}>
          <FontAwesomeIcon icon={faImage} />
        </div>
      )}
      <div style={{ padding: "10px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
        <div style={{ minWidth: 0 }}>
          <p style={{ margin: 0, fontWeight: 600, fontSize: "0.9rem" }}>{name}</p>
          <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {model.spotted ? `✓ ${t("spotted")}` : t("notSpotted")}
          </p>
        </div>
        {model.spotted && spot && (
          <LikeButton spotId={spot.id} likeCount={spot.likeCount} likedByMe={spot.likedByMe} onToggle={onLikeToggle} compact />
        )}
      </div>
    </div>
  );
}

export default function BrandDetail() {
  const { username: usernameParam, slug } = useParams<{ username?: string; slug: string }>();
  const { hash } = useLocation();
  const { t, i18n } = useTranslation();
  const [brand, setBrand] = useState<BrandDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const isUserBrand = Boolean(usernameParam);

  useEffect(() => {
    if (!slug) return;
    if (usernameParam) {
      usersApi.getBrandDetail(usernameParam, slug).then(setBrand).catch(() => setBrand(null)).finally(() => setLoading(false));
    } else {
      brandsApi.get(slug).then(setBrand).catch(() => setBrand(null)).finally(() => setLoading(false));
    }
  }, [slug, usernameParam]);

  useEffect(() => {
    if (!brand || !hash || !hash.startsWith("#model-")) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      const timeoutId = setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
      return () => clearTimeout(timeoutId);
    }
  }, [brand, hash]);

  const name = (m: BrandDetailModel) => (i18n.language === "nl" ? m.nameNl : m.nameEn);
  const brandName = brand ? (i18n.language === "nl" ? brand.nameNl : brand.nameEn) : "";

  function handleLikeToggle(spotId: string, liked: boolean, likeCount: number) {
    if (!brand) return;
    setBrand({
      ...brand,
      models: brand.models.map((m) => ({
        ...m,
        spots: m.spots.map((s) => (s.id === spotId ? { ...s, likedByMe: liked, likeCount } : s)),
      })),
    });
  }

  if (loading) return <LoadingSpinner />;
  if (!brand) return <div style={{ paddingTop: "1rem" }}>Merk niet gevonden.</div>;

  return (
    <>
      <header style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
        <Link to={isUserBrand && usernameParam ? `/${usernameParam}` : "/spots/brands"} className="btn btn-ghost"><FontAwesomeIcon icon={faArrowLeft} /></Link>
        <h1 style={{ margin: 0, fontSize: "1.5rem", flex: 1 }}>{brandName}</h1>
      </header>
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-muted)" }}>
          {brand.spottedCount} / {brand.totalModels}
        </p>
        <div className="progress-bar" style={{ marginTop: "8px" }}>
          <div
            className={`progress-bar-fill ${brand.spottedCount === brand.totalModels ? "complete" : ""}`}
            style={{ width: `${brand.totalModels ? Math.round((brand.spottedCount / brand.totalModels) * 100) : 0}%` }}
          />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
        <h2 style={{ fontSize: "1rem", margin: 0, color: "var(--text-muted)" }}>{t("models")}</h2>
        <div style={{ display: "flex", gap: "4px" }}>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ padding: "8px", opacity: viewMode === "list" ? 1 : 0.5 }}
            onClick={() => setViewMode("list")}
            title={t("listView")}
            aria-pressed={viewMode === "list"}
          >
            <FontAwesomeIcon icon={faList} />
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ padding: "8px", opacity: viewMode === "grid" ? 1 : 0.5 }}
            onClick={() => setViewMode("grid")}
            title={t("gridView")}
            aria-pressed={viewMode === "grid"}
          >
            <FontAwesomeIcon icon={faGrip} />
          </button>
        </div>
      </div>
      {viewMode === "list" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {brand.models.map((model) => (
            <div key={model.id} id={`model-${model.id}`}>
              <ModelCardList
                model={model}
                name={name(model)}
                t={t}
                API_BASE={API_BASE}
                onLikeToggle={handleLikeToggle}
              />
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {brand.models.map((model) => (
            <div key={model.id} id={`model-${model.id}`}>
              <ModelCardGrid
                model={model}
                name={name(model)}
                t={t}
                API_BASE={API_BASE}
                onLikeToggle={handleLikeToggle}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
