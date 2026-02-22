import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrophy, faLock, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { achievementsApi, type Achievement } from "../api/client";

export default function Achievements() {
  const { t, i18n } = useTranslation();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    achievementsApi.list().then(setAchievements).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const achievementName = (a: Achievement) => (i18n.language === "nl" ? a.nameNl : a.nameEn);
  const achievementDesc = (a: Achievement) => (i18n.language === "nl" ? a.descriptionNl : a.descriptionEn) || "";

  async function handleResetAchievements() {
    if (!confirm(t("resetAchievementsConfirm"))) return;
    setResetting(true);
    try {
      await achievementsApi.reset();
      achievementsApi.list().then(setAchievements);
    } finally {
      setResetting(false);
    }
  }

  if (loading) return <div style={{ paddingTop: "1rem" }}>Loading…</div>;

  return (
    <>
      <header style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
        <Link to="/profile" className="btn btn-ghost"><FontAwesomeIcon icon={faArrowLeft} /></Link>
        <h1 style={{ margin: 0, fontSize: "1.5rem", flex: 1 }}>{t("achievements")}</h1>
      </header>
      {achievements.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No achievements defined.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {achievements.map((a) => (
            <div
              key={a.id}
              className="card"
              style={{
                opacity: a.unlocked ? 1 : 0.6,
                borderLeft: a.unlocked ? "4px solid var(--success)" : "4px solid transparent",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <span style={{ fontSize: "1.5rem" }}>
                  <FontAwesomeIcon icon={a.unlocked ? faTrophy : faLock} />
                </span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{achievementName(a)}</p>
                  {achievementDesc(a) && <p style={{ margin: "4px 0 0", fontSize: "0.875rem", color: "var(--text-muted)" }}>{achievementDesc(a)}</p>}
                  {a.unlockedAt && (
                    <p style={{ margin: "4px 0 0", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {new Date(a.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div style={{ marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}
          onClick={handleResetAchievements}
          disabled={resetting}
        >
          {resetting ? "…" : t("resetAchievements")}
        </button>
      </div>
    </>
  );
}
