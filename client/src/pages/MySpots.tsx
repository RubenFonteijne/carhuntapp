import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { brandsApi, type BrandProgress } from "../api/client";
import LoadingSpinner from "../components/LoadingSpinner";
import PullToRefresh from "../components/PullToRefresh";

export default function MySpots() {
  const { t, i18n } = useTranslation();
  const [progress, setProgress] = useState<BrandProgress[]>([]);
  const [loading, setLoading] = useState(true);

  function fetchData() {
    setLoading(true);
    brandsApi.progress()
      .then(setProgress)
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  async function refreshForPull() {
    const data = await brandsApi.progress();
    setProgress(data);
  }

  useEffect(() => {
    fetchData();
  }, []);

  const progressBrandName = (b: BrandProgress) => (i18n.language === "nl" ? b.nameNl : b.nameEn);

  if (loading) return <LoadingSpinner />;

  return (
    <PullToRefresh onRefresh={refreshForPull}>
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>{t("mySpots")}</h1>
      </header>
      <h2 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text-muted)" }}>{t("brands")}</h2>
      {progress.length === 0 ? (
        <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>{t("noBrands")}</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "1.5rem" }}>
          {progress.map((b) => (
            <Link key={b.id} to={`/spots/brands/${b.slug}`} className="card" style={{ display: "block", textDecoration: "none", color: "inherit" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>{progressBrandName(b)}</strong>
                <span style={{ color: b.isComplete ? "var(--success)" : "var(--text-muted)" }}>{b.percentage}%</span>
              </div>
              <p style={{ margin: "4px 0 0", fontSize: "0.875rem", color: "var(--text-muted)" }}>{b.spottedCount} / {b.totalModels}</p>
              <div className="progress-bar">
                <div className={`progress-bar-fill ${b.isComplete ? "complete" : ""}`} style={{ width: `${b.percentage}%` }} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </PullToRefresh>
  );
}
