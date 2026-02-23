import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faStar, faTrophy, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { feedApi, spotsApi, adsApi, challengesApi, type FeedItem, type FeedItemWithSource } from "../api/client";
import type { ChallengeListItem } from "../api/client";
import LoadingSpinner from "../components/LoadingSpinner";
import PullToRefresh from "../components/PullToRefresh";

const API_BASE = "";
const AD_EVERY_N = 5;
const FALLBACK_AD_IMAGE = "https://img.freepik.com/free-psd/car-rental-automotive-web-banner-template_120329-4451.jpg?semt=ais_user_personalization&w=740&q=80";

function AdBlock({ imageUrl }: { imageUrl: string }) {
  return (
    <a
      href="#"
      className="card"
      style={{ padding: 0, overflow: "hidden", display: "block", textDecoration: "none", color: "inherit" }}
      onClick={(e) => e.preventDefault()}
      aria-label="Reclame"
    >
      <img
        src={imageUrl}
        alt=""
        style={{ width: "100%", aspectRatio: "2/1", objectFit: "cover", display: "block" }}
      />
    </a>
  );
}

function FeedCard({
  item,
  source,
  onLikeToggle,
  i18nLang,
}: {
  item: FeedItem;
  source: "own" | "following" | "popular" | "other";
  onLikeToggle: (spotId: string, liked: boolean, likeCount: number) => void;
  i18nLang: string;
}) {
  const { t } = useTranslation();
  const [toggling, setToggling] = useState(false);
  const modelName = i18nLang === "nl" ? item.model.nameNl : item.model.nameEn;
  const brandName = i18nLang === "nl" ? item.model.brand.nameNl : item.model.brand.nameEn;
  const sourceLabel =
    source === "own" ? ` - ${t("yourLabel")}` : source === "following" ? ` - ${t("friendLabel")}` : source === "popular" ? ` - ${t("popularLabel")} ` : "";

  async function handleLike() {
    if (toggling) return;
    setToggling(true);
    try {
      const res = await spotsApi.toggleLike(item.id);
      onLikeToggle(item.id, res.liked, res.likeCount);
    } finally {
      setToggling(false);
    }
  }

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      <img
        src={API_BASE + item.photoPath}
        alt=""
        style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }}
      />
      <div style={{ padding: "12px" }}>
        <Link
          to={item.user.username ? `/${item.user.username}` : "#"}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          {item.user.avatarUrl ? (
            <img
              src={item.user.avatarUrl}
              alt=""
              style={{ width: 28, height: 28, borderRadius: "50%" }}
            />
          ) : (
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "var(--bg-elevated)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                color: "var(--text-muted)",
              }}
            >
              {(item.user.username || item.user.name)?.charAt(0)?.toUpperCase() || "?"}
            </div>
          )}
          <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>
            {item.user.username || item.user.name || "—"}
            <span style={{ fontWeight: 400, color: "var(--text-muted)", fontSize: "0.85rem" }}>
              {sourceLabel}
              {source === "popular" && <FontAwesomeIcon icon={faStar} style={{ marginLeft: "2px", fontSize: "0.75rem" }} />}
            </span>
          </span>
        </Link>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: "8px", paddingTop: "8px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
          <div style={{ minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: "0.9rem" }}>
              {brandName} {modelName}
            </p>
            {((item.year != null && item.year > 1900) || item.location) && (
              <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                {item.year != null && item.year > 1900 && `${item.year}`}
                {item.year != null && item.year > 1900 && item.location && " · "}
                {item.location || ""}
              </p>
            )}
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ flexShrink: 0, padding: "4px 8px", fontSize: "0.875rem" }}
            onClick={handleLike}
            disabled={toggling}
            aria-label={item.likedByMe ? "Unlike" : "Like"}
          >
            <FontAwesomeIcon
              icon={faHeart}
              style={{
                marginRight: "6px",
                color: item.likedByMe ? "var(--error, #B8FF5F)" : "var(--text-muted)",
                opacity: item.likedByMe ? 1 : 0.7,
              }}
            />
            {item.likeCount}
          </button>
        </div>
      </div>
    </div>
  );
}

const SCROLL_THRESHOLD = 60;

function formatMonth(month: string): string {
  const [y, m] = month.split("-");
  const date = new Date(parseInt(y, 10), parseInt(m, 10) - 1);
  return date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

function MonthlyChallengeBlock({
  currentChallenge,
  lang,
  t,
}: {
  currentChallenge: ChallengeListItem;
  lang: string;
  t: (key: string) => string;
}) {
  const nameNl = currentChallenge.model.nameNl;
  const nameEn = currentChallenge.model.nameEn;
  const brandNl = currentChallenge.model.brand.nameNl;
  const brandEn = currentChallenge.model.brand.nameEn;
  const modelName = lang === "nl" ? nameNl : nameEn;
  const brandName = lang === "nl" ? brandNl : brandEn;

  return (
    <Link
      to="/challenge"
      className="card"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 14px",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "10px",
          background: "var(--bg-elevated)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <FontAwesomeIcon icon={faTrophy} style={{ color: "var(--primary)", fontSize: "1.1rem" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.02em" }}>
          {t("monthlyChallenge")}
        </p>
        <p style={{ margin: "2px 0 0", fontSize: "0.95rem", fontWeight: 600 }}>
          {formatMonth(currentChallenge.month)} – {brandName} {modelName}
        </p>
        <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {currentChallenge.submissionCount} {currentChallenge.submissionCount === 1 ? "inzending" : "inzendingen"}
        </p>
      </div>
      <FontAwesomeIcon icon={faChevronRight} style={{ color: "var(--text-muted)", fontSize: "0.85rem", flexShrink: 0 }} aria-hidden />
    </Link>
  );
}

export default function Dashboard() {
  const { t, i18n } = useTranslation();
  const [feed, setFeed] = useState<FeedItemWithSource[] | null>(null);
  const [adUrls, setAdUrls] = useState<string[]>([]);
  const [challengeList, setChallengeList] = useState<{ challenges: ChallengeListItem[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  const refreshFeed = useCallback(async () => {
    const data = await feedApi.get();
    setFeed(data.feed);
  }, []);

  useEffect(() => {
    setLoading(true);
    refreshFeed().catch(() => {}).finally(() => setLoading(false));
  }, [refreshFeed]);
  useEffect(() => {
    adsApi.getUrls().then(({ urls }) => setAdUrls(urls)).catch(() => {});
  }, []);
  useEffect(() => {
    challengesApi.list().then(setChallengeList).catch(() => setChallengeList({ challenges: [] }));
  }, []);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      if (y < SCROLL_THRESHOLD) {
        setHeaderVisible(true);
      } else if (y > lastScrollY.current) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      lastScrollY.current = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleLikeToggle(spotId: string, liked: boolean, likeCount: number) {
    if (!feed) return;
    setFeed(
      feed.map((it) => (it.id === spotId ? { ...it, likedByMe: liked, likeCount } : it))
    );
  }

  const feedItems: FeedItemWithSource[] = feed ?? [];
  const feedWithAds: Array<
    { type: "spot"; item: FeedItem; source: "own" | "following" | "popular" | "other" } | { type: "ad"; id: number }
  > = [];
  feedItems.forEach((entry, index) => {
    if (index > 0 && index % AD_EVERY_N === 0) {
      feedWithAds.push({ type: "ad", id: Math.floor(index / AD_EVERY_N) });
    }
    feedWithAds.push({ type: "spot", item: entry, source: entry.source });
  });

  if (loading) return <LoadingSpinner />;

  return (
    <PullToRefresh onRefresh={refreshFeed}>
      <div
        className="app-logo"
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          padding: "1rem",
          textAlign: "center",
          fontSize: "1.5rem",
          background: "var(--bg)",
          zIndex: 10,
          transform: headerVisible ? "translateY(0)" : "translateY(-100%)",
          transition: "transform 0.25s ease-out",
        }}
      >
        {t("appName")}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "0 1rem 1rem" }}>
        {challengeList?.challenges.find((c) => c.isCurrent) && (
          <MonthlyChallengeBlock
            currentChallenge={challengeList.challenges.find((c) => c.isCurrent)!}
            lang={i18n.language === "nl" ? "nl" : "en"}
            t={t}
          />
        )}
        {feedItems.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("noSpotsInFeed")}</p>
        ) : (
          <>
            {feedWithAds.map((entry) =>
            entry.type === "ad" ? (
              <AdBlock
                key={`ad-${entry.id}`}
                imageUrl={adUrls.length > 0 ? adUrls[entry.id % adUrls.length]! : FALLBACK_AD_IMAGE}
              />
            ) : (
              <FeedCard
                key={entry.item.id}
                item={entry.item}
                source={entry.source}
                onLikeToggle={handleLikeToggle}
                i18nLang={i18n.language}
              />
            )
          )}
          </>
        )}
      </div>
    </PullToRefresh>
  );
}
