import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const isNl = i18n.language === "nl";
  return (
    <button
      type="button"
      className="btn btn-ghost"
      style={{ fontSize: "0.875rem" }}
      onClick={() => i18n.changeLanguage(isNl ? "en" : "nl")}
      aria-label={isNl ? "Switch to English" : "Switch naar Nederlands"}
    >
      {isNl ? "EN" : "NL"}
    </button>
  );
}
