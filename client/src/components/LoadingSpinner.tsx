import { useTranslation } from "react-i18next";

export default function LoadingSpinner() {
  const { t } = useTranslation();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "40vh",
        gap: "1rem",
        paddingTop: "2rem",
      }}
      aria-live="polite"
      aria-busy="true"
    >
      <div className="loading-spinner-circle" aria-hidden />
      <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("loading")}</p>
    </div>
  );
}
