import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrophy } from "@fortawesome/free-solid-svg-icons";
import { achievementsApi, type Achievement } from "../api/client";

import "./AchievementUnlockedModal.css";

type Props = { achievementKeys: string[]; onClose: () => void };

export default function AchievementUnlockedModal({ achievementKeys, onClose }: Props) {
  const { t, i18n } = useTranslation();
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    achievementsApi.list().then((all) => {
      setAchievements(all.filter((a) => achievementKeys.includes(a.key)));
    });
  }, [achievementKeys]);

  const name = (a: Achievement) => (i18n.language === "nl" ? a.nameNl : a.nameEn);
  const desc = (a: Achievement) => (i18n.language === "nl" ? a.descriptionNl : a.descriptionEn) || "";

  return (
    <div className="achievement-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={t("achievementUnlocked")}>
      <div className="achievement-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="achievement-modal-confetti" aria-hidden />
        <div className="achievement-modal-trophy">
          <FontAwesomeIcon icon={faTrophy} />
        </div>
        <h2 className="achievement-modal-title">{t("achievementUnlocked")}</h2>
        <div className="achievement-modal-list">
          {achievements.map((a) => (
            <div key={a.id} className="achievement-modal-item">
              <span className="achievement-modal-item-name">{name(a)}</span>
              {desc(a) && <span className="achievement-modal-item-desc">{desc(a)}</span>}
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-primary achievement-modal-btn" onClick={onClose}>
          {t("nice")}
        </button>
      </div>
    </div>
  );
}
