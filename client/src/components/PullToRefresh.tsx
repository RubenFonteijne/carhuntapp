import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const PULL_THRESHOLD = 60;
const MAX_PULL = 80;

type Props = { onRefresh: () => Promise<void>; children: React.ReactNode };

export default function PullToRefresh({ onRefresh, children }: Props) {
  const { t } = useTranslation();
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const touchStartY = useRef(0);
  const atTop = useRef(true);
  const pullDistanceRef = useRef(0);
  pullDistanceRef.current = pullDistance;

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  }, [onRefresh]);

  useEffect(() => {
    function onTouchStart(e: TouchEvent) {
      atTop.current = window.scrollY < 5;
      touchStartY.current = e.touches[0]?.clientY ?? 0;
    }
    function onTouchMove(e: TouchEvent) {
      if (!atTop.current || refreshing) return;
      const y = e.touches[0]?.clientY ?? 0;
      const delta = y - touchStartY.current;
      if (delta > 0 && window.scrollY < 5) {
        const d = Math.min(delta, MAX_PULL);
        setPullDistance(d);
      }
    }
    function onTouchEnd() {
      if (refreshing) return;
      const current = pullDistanceRef.current;
      setPullDistance(0);
      if (current >= PULL_THRESHOLD) {
        handleRefresh();
      }
    }
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
    };
  }, [refreshing, handleRefresh]);

  const showIndicator = pullDistance > 0 || refreshing;
  const indicatorHeight = refreshing ? 52 : Math.min(pullDistance * 0.65, 52);

  return (
    <>
      {showIndicator && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: indicatorHeight,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--bg)",
            zIndex: 20,
            transition: refreshing ? "none" : "height 0.15s ease-out",
            boxShadow: indicatorHeight > 10 ? "0 4px 12px rgba(0,0,0,0.2)" : "none",
          }}
        >
          {refreshing ? (
            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", fontSize: "0.9rem" }}>
              <div className="loading-spinner-circle" style={{ width: 24, height: 24, borderWidth: 2 }} aria-hidden />
              <span>{t("refreshing")}</span>
            </div>
          ) : (
            <div
              style={{
                width: 28,
                height: 28,
                border: "2px solid rgba(255,255,255,0.2)",
                borderTopColor: "var(--accent)",
                borderRadius: "50%",
                animation: "loading-spin 0.8s linear infinite",
                opacity: pullDistance >= PULL_THRESHOLD ? 1 : 0.5,
              }}
              aria-hidden
            />
          )}
        </div>
      )}
      {children}
    </>
  );
}
