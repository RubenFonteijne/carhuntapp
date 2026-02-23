import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faTimes } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import { profileApi, usersApi, type DreamGarageResponse, type DreamGarageSlotDto, type DreamGarageSpotDto } from "../api/client";

const API_BASE = "";

export default function DreamGarage() {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser } = useAuth();
  const { t, i18n } = useTranslation();
  const [data, setData] = useState<DreamGarageResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [pickerSlot, setPickerSlot] = useState<number | null>(null);
  const [draftSlots, setDraftSlots] = useState<DreamGarageSlotDto[]>([]);
  const [saving, setSaving] = useState(false);

  const isOwn = Boolean(
    username && currentUser?.username && username.toLowerCase() === currentUser.username.toLowerCase()
  );

  useEffect(() => {
    if (!username) return;
    if (isOwn) {
      profileApi
        .getDreamGarage()
        .then((res) => {
          setData(res);
          setDraftSlots(res.slots ?? []);
        })
        .catch(() => setData(null))
        .finally(() => setLoading(false));
    } else {
      usersApi
        .getDreamGarage(username)
        .then((res) => {
          setData(res);
          setDraftSlots(res.slots ?? []);
        })
        .catch(() => setData(null))
        .finally(() => setLoading(false));
    }
  }, [username, isOwn]);

  function handlePickSpot(slotNumber: number, spot: DreamGarageSpotDto | null) {
    setDraftSlots((prev) =>
      prev.map((s) => (s.slot === slotNumber ? { ...s, spot } : s))
    );
    setPickerSlot(null);
  }

  async function handleSave() {
    const payload: Record<number, string | null> = {};
    for (let i = 1; i <= 6; i++) payload[i] = draftSlots.find((s) => s.slot === i)?.spot?.id ?? null;
    setSaving(true);
    try {
      await profileApi.updateDreamGarage({ slots: payload });
      const res = await profileApi.getDreamGarage();
      setData(res);
      setDraftSlots(res.slots ?? []);
    } catch {
      // ignore
    } finally {
      setSaving(false);
    }
  }

  const displaySlots = isOwn ? draftSlots : (data?.slots ?? []);
  const mySpots = data?.mySpots ?? [];
  const hasChanges =
    isOwn &&
    data?.slots &&
    draftSlots.some(
      (d, i) => (data.slots[i]?.spot?.id ?? null) !== (d.spot?.id ?? null)
    );

  const name = (s: DreamGarageSpotDto) =>
    i18n.language === "nl" ? s.model.nameNl : s.model.nameEn;
  const brandName = (s: DreamGarageSpotDto) =>
    i18n.language === "nl" ? s.model.brand.nameNl : s.model.brand.nameEn;

  if (loading) return <LoadingSpinner />;
  if (!data) return <div style={{ paddingTop: "1rem" }}>Niet gevonden.</div>;

  const profileUsername = data.user?.username ?? username ?? "";

  return (
    <>
      <header style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
        <Link to={profileUsername ? `/${profileUsername}` : "/"} className="btn btn-ghost">
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>
        <h1 style={{ margin: 0, fontSize: "1.5rem", flex: 1 }}>{t("dreamGarage")}</h1>
        {isOwn && hasChanges && (
          <button type="button" className="btn" onClick={handleSave} disabled={saving}>
            {saving ? "…" : t("save")}
          </button>
        )}
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gridTemplateRows: "auto auto auto",
          gap: "12px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {displaySlots.slice(0, 6).map((slot) => (
          <div
            key={slot.slot}
            className="card"
            style={{
              padding: 0,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              minWidth: 0,
            }}
          >
            <p style={{ margin: 0, padding: "8px", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>
              {t(slot.labelKey)}
            </p>
            {slot.spot ? (
              <>
                <div style={{ width: "100%", aspectRatio: "1/1", overflow: "hidden", flexShrink: 0 }}>
                  <img
                    src={API_BASE + slot.spot.photoPath}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div style={{ padding: "8px" }}>
                  <p style={{ margin: 0, fontSize: "0.85rem", fontWeight: 600 }}>
                    {brandName(slot.spot)} {name(slot.spot)}
                  </p>
                  <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    {slot.spot.year != null && slot.spot.year > 1900 && `${slot.spot.year} · `}{slot.spot.location || "—"}
                  </p>
                </div>
                {isOwn && (
                  <div style={{ display: "flex", gap: "4px", padding: "8px" }}>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ flex: 1, fontSize: "0.8rem" }}
                      onClick={() => setPickerSlot(slot.slot)}
                    >
                      {t("chooseSpot")}
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ padding: "4px 8px" }}
                      onClick={() => handlePickSpot(slot.slot, null)}
                      aria-label="Verwijderen"
                    >
                      <FontAwesomeIcon icon={faTimes} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              isOwn ? (
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{
                    width: "100%",
                    aspectRatio: "1/1",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--bg-elevated)",
                    color: "var(--text-muted)",
                    fontSize: "0.9rem",
                    padding: "8px",
                  }}
                  onClick={() => setPickerSlot(slot.slot)}
                >
                  {t("noCarChosen")}
                </button>
              ) : (
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "1/1",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--bg-elevated)",
                    color: "var(--text-muted)",
                    fontSize: "0.9rem",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  {t("noCarChosen")}
                </div>
              )
            )}
          </div>
        ))}
      </div>

      {pickerSlot != null && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#000",
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
            padding: "1rem",
          }}
          onClick={() => setPickerSlot(null)}
        >
          <div style={{ flex: 1, overflow: "auto" }} onClick={(e) => e.stopPropagation()}>
            <p style={{ margin: "0 0 0.5rem", color: "var(--text-muted)" }}>{t("chooseSpot")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
              {(() => {
                const usedInOtherSlots = new Set(
                  draftSlots.filter((s) => s.slot !== pickerSlot && s.spot).map((s) => s.spot!.id)
                );
                const availableSpots = mySpots.filter((spot) => !usedInOtherSlots.has(spot.id));
                return availableSpots.length === 0 ? (
                  <p style={{ gridColumn: "1 / -1", color: "var(--text-muted)" }}>{t("noSpotsYet")}</p>
                ) : (
                  availableSpots.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      className="card"
                      style={{
                        padding: 0,
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        textAlign: "left",
                      }}
                      onClick={() => handlePickSpot(pickerSlot, spot)}
                    >
                      <div style={{ width: "100%", aspectRatio: "1/1", overflow: "hidden" }}>
                        <img
                          src={API_BASE + spot.photoPath}
                          alt=""
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                      </div>
                      <div style={{ padding: "8px" }}>
                        <p style={{ margin: 0, fontWeight: 600, fontSize: "0.85rem", color: "#fff" }}>{brandName(spot)} {name(spot)}</p>
                        <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                          {spot.year != null && spot.year > 1900 && `${spot.year} · `}{spot.location || "—"}
                        </p>
                      </div>
                    </button>
                  ))
                );
              })()}
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ marginTop: "1rem", display: "block", marginLeft: "auto", marginRight: "auto", padding: "12px" }}
              onClick={() => setPickerSlot(null)}
              aria-label={t("cancel")}
            >
              <FontAwesomeIcon icon={faTimes} style={{ fontSize: "1.5rem" }} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
