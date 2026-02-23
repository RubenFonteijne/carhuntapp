import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faTrophy, faMedal, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { challengesApi, spotsApi, brandsApi, type ChallengeListItem, type ChallengeDetail, type Spot, type Brand } from "../api/client";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";

const API_BASE = "";
const POLL_INTERVAL_MS = 30000;

function formatMonth(month: string): string {
  const [y, m] = month.split("-");
  const date = new Date(parseInt(y, 10), parseInt(m, 10) - 1);
  return date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

export default function MonthlyChallenge() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const [list, setList] = useState<{ challenges: ChallengeListItem[] } | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<ChallengeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [mySpotsForModel, setMySpotsForModel] = useState<Spot[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrandId, setSelectedBrandId] = useState<string>("");
  const [selectedModelId, setSelectedModelId] = useState<string>("");
  const [creating, setCreating] = useState(false);

  const isAdmin = user?.role === "admin";
  const lang = i18n.language === "nl" ? "nl" : "en";
  const modelName = (c: ChallengeListItem | ChallengeDetail) => (lang === "nl" ? c.model.nameNl : c.model.nameEn);
  const brandName = (c: ChallengeListItem | ChallengeDetail) => (lang === "nl" ? c.model.brand.nameNl : c.model.brand.nameEn);

  const fetchList = useCallback(() => {
    challengesApi.list().then(setList).catch(() => setList({ challenges: [] })).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }
    setDetailLoading(true);
    challengesApi
      .get(selectedId)
      .then(setDetail)
      .catch(() => setDetail(null))
      .finally(() => setDetailLoading(false));
  }, [selectedId]);

  useEffect(() => {
    if (!selectedId || !detail || detail.status !== "active") return;
    const timer = setInterval(() => {
      challengesApi.get(selectedId).then(setDetail).catch(() => {});
    }, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [selectedId, detail?.status]);

  useEffect(() => {
    if (createModalOpen) {
      brandsApi.list().then(setBrands).catch(() => setBrands([]));
    }
  }, [createModalOpen]);

  const currentChallenge = list?.challenges.find((c) => c.isCurrent);
  const pastChallenges = list?.challenges.filter((c) => !c.isCurrent && c.status === "closed") ?? [];

  async function openSubmitModal() {
    if (!detail) return;
    const { spots } = await spotsApi.list();
    const forModel = spots.filter((s) => s.model.id === detail.model.id);
    setMySpotsForModel(forModel);
    setSubmitModalOpen(true);
  }

  async function handleSubmit(spotId: string) {
    if (!selectedId || !detail) return;
    setSubmitting(true);
    try {
      await challengesApi.submit(selectedId, spotId);
      setDetail({ ...detail, mySubmission: { id: "", spotId, spot: mySpotsForModel.find((s) => s.id === spotId)! }, myVoteSubmissionId: detail.myVoteSubmissionId });
      challengesApi.get(selectedId).then(setDetail);
      setSubmitModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRemoveSubmit() {
    if (!selectedId || !detail) return;
    try {
      await challengesApi.removeSubmit(selectedId);
      setDetail({ ...detail, mySubmission: null });
      challengesApi.get(selectedId).then(setDetail);
    } catch {
      // ignore
    }
  }

  async function handleVote(submissionId: string) {
    if (!selectedId || !detail) return;
    try {
      await challengesApi.vote(selectedId, submissionId);
      setDetail({ ...detail, myVoteSubmissionId: submissionId });
      challengesApi.get(selectedId).then(setDetail);
    } catch {
      // ignore
    }
  }

  async function handleCreateChallenge() {
    if (!selectedModelId) return;
    setCreating(true);
    try {
      await challengesApi.create({ modelId: selectedModelId });
      setCreateModalOpen(false);
      setSelectedModelId("");
      setSelectedBrandId("");
      fetchList();
      const next = list?.challenges?.[0]?.id ?? null;
      if (next) setSelectedId(next);
    } finally {
      setCreating(false);
    }
  }

  if (loading) return <LoadingSpinner />;

  if (selectedId && detail) {
    return (
      <>
        <header style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
          <button type="button" className="btn btn-ghost" onClick={() => setSelectedId(null)} aria-label={t("cancel")}>
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>
          <h1 style={{ margin: 0, fontSize: "1.5rem", flex: 1 }}>
            {formatMonth(detail.month)} – {brandName(detail)} {modelName(detail)}
          </h1>
        </header>

        {detailLoading ? (
          <LoadingSpinner />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="card">
              <p style={{ margin: 0, fontWeight: 600 }}>
                {detail.status === "active" ? t("challengeOfMonth") : t("pastChallenges")}
              </p>
              <p style={{ margin: "4px 0 0", fontSize: "0.9rem", color: "var(--text-muted)" }}>
                {brandName(detail)} {modelName(detail)}
              </p>
              {detail.status === "active" && (
                <div style={{ marginTop: "12px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {detail.mySubmission ? (
                    <>
                      <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>{t("youSubmitted")}</span>
                      <button type="button" className="btn btn-ghost" style={{ fontSize: "0.85rem" }} onClick={handleRemoveSubmit}>
                        {t("removeSubmission")}
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn btn-primary" onClick={openSubmitModal}>
                      {t("submitSpot")}
                    </button>
                  )}
                </div>
              )}
            </div>

            {detail.top3Results && detail.top3Results.length > 0 && (
              <div className="card">
                <h2 style={{ margin: "0 0 12px", fontSize: "1rem" }}>{t("leaderboard")} – Top 3</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {detail.top3Results.map((r) => (
                    <div key={r.rank} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ width: 24, textAlign: "center" }}>
                        {r.rank === 1 && <FontAwesomeIcon icon={faTrophy} style={{ color: "var(--gold, #d4a017)" }} />}
                        {r.rank === 2 && <FontAwesomeIcon icon={faMedal} style={{ color: "var(--silver, #c0c0c0)" }} />}
                        {r.rank === 3 && <FontAwesomeIcon icon={faMedal} style={{ color: "var(--bronze, #cd7f32)" }} />}
                      </span>
                      {r.user?.username ? (
                        <Link to={`/${r.user.username}`} style={{ color: "inherit", textDecoration: "none" }}>
                          @{r.user.username}
                        </Link>
                      ) : (
                        <span>{r.user?.name || "—"}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="card">
              <h2 style={{ margin: "0 0 12px", fontSize: "1rem" }}>{t("leaderboard")}</h2>
              {detail.leaderboard.length === 0 ? (
                <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.9rem" }}>Nog geen inzendingen.</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {detail.leaderboard.map((entry, idx) => (
                    <div
                      key={entry.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "8px 0",
                        borderBottom: idx < detail.leaderboard.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
                      }}
                    >
                      <span style={{ width: 28, fontWeight: 600, color: "var(--text-muted)" }}>#{idx + 1}</span>
                      <img
                        src={API_BASE + entry.spot.photoPath}
                        alt=""
                        style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontWeight: 500 }}>
                          {entry.user?.username ? `@${entry.user.username}` : entry.user?.name || "—"}
                        </p>
                        <p style={{ margin: "2px 0 0", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                          {entry.voteCount} {t("votes")}
                        </p>
                      </div>
                      {detail.status === "active" && detail.myVoteSubmissionId !== entry.id && (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ fontSize: "0.85rem" }}
                          onClick={() => handleVote(entry.id)}
                        >
                          {t("vote")}
                        </button>
                      )}
                      {detail.status === "active" && detail.myVoteSubmissionId === entry.id && (
                        <span style={{ fontSize: "0.85rem", color: "var(--success)" }}>✓ {t("vote")}</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {submitModalOpen && (
          <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setSubmitModalOpen(false)}>
            <div className="card modal-content" style={{ maxWidth: 360 }} onClick={(e) => e.stopPropagation()}>
              <h3 style={{ margin: "0 0 12px" }}>{t("submitSpot")}</h3>
              {mySpotsForModel.length === 0 ? (
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                  Je hebt nog geen spots van dit model. Voeg eerst een spot toe.
                </p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {mySpotsForModel.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      className="btn"
                      style={{ display: "flex", alignItems: "center", gap: "12px", textAlign: "left" }}
                      onClick={() => handleSubmit(spot.id)}
                      disabled={submitting}
                    >
                      <img
                        src={API_BASE + spot.photoPath}
                        alt=""
                        style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 6 }}
                      />
                      <span>{spot.location || spot.model?.nameNl || spot.id}</span>
                    </button>
                  ))}
                </div>
              )}
              <button type="button" className="btn btn-ghost" style={{ marginTop: "12px" }} onClick={() => setSubmitModalOpen(false)}>
                {t("cancel")}
              </button>
            </div>
          </div>
        )}

        {createModalOpen && (
          <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setCreateModalOpen(false)}>
            <div className="card modal-content" style={{ maxWidth: 360 }} onClick={(e) => e.stopPropagation()}>
              <h3 style={{ margin: "0 0 12px" }}>{t("newChallenge")}</h3>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem" }}>{t("brand")}</label>
              <select
                className="input"
                value={selectedBrandId}
                onChange={(e) => {
                  setSelectedBrandId(e.target.value);
                  setSelectedModelId("");
                }}
                style={{ width: "100%", marginBottom: "12px" }}
              >
                <option value="">{t("selectModel")}</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {lang === "nl" ? b.nameNl : b.nameEn}
                  </option>
                ))}
              </select>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem" }}>{t("model")}</label>
              <select
                className="input"
                value={selectedModelId}
                onChange={(e) => setSelectedModelId(e.target.value)}
                style={{ width: "100%", marginBottom: "12px" }}
              >
                <option value="">{t("selectModel")}</option>
                {brands
                  .find((b) => b.id === selectedBrandId)
                  ?.models?.map((m) => (
                    <option key={m.id} value={m.id}>
                      {lang === "nl" ? m.nameNl : m.nameEn}
                    </option>
                  ))}
              </select>
              <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <button type="button" className="btn btn-primary" onClick={handleCreateChallenge} disabled={!selectedModelId || creating}>
                  {t("createChallenge")}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setCreateModalOpen(false)}>
                  {t("cancel")}
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <header style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem", flex: 1 }}>{t("monthlyChallenge")}</h1>
        {isAdmin && (
          <button type="button" className="btn btn-primary" onClick={() => setCreateModalOpen(true)}>
            {t("newChallenge")}
          </button>
        )}
      </header>

      {currentChallenge ? (
        <div
          className="card"
          style={{ cursor: "pointer", marginBottom: "1rem" }}
          onClick={() => setSelectedId(currentChallenge.id)}
          onKeyDown={(e) => e.key === "Enter" && setSelectedId(currentChallenge.id)}
          role="button"
          tabIndex={0}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>{t("challengeOfMonth")}</p>
              <p style={{ margin: "4px 0 0", fontSize: "0.9rem", color: "var(--text-muted)" }}>
                {formatMonth(currentChallenge.month)} – {brandName(currentChallenge)} {modelName(currentChallenge)}
              </p>
              <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                {currentChallenge.submissionCount} inzendingen
              </p>
            </div>
            <FontAwesomeIcon icon={faChevronDown} style={{ color: "var(--text-muted)" }} />
          </div>
        </div>
      ) : (
        <div className="card">
          <p style={{ margin: 0, color: "var(--text-muted)" }}>{t("noActiveChallenge")}</p>
          {isAdmin && (
            <p style={{ margin: "8px 0 0", fontSize: "0.9rem" }}>
              <button type="button" className="btn btn-ghost" style={{ padding: 0 }} onClick={() => setCreateModalOpen(true)}>
                {t("newChallenge")}
              </button>
            </p>
          )}
        </div>
      )}

      {pastChallenges.length > 0 && (
        <>
          <h2 style={{ margin: "1.5rem 0 0.5rem", fontSize: "1rem" }}>{t("pastChallenges")}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {pastChallenges.map((c) => (
              <div
                key={c.id}
                className="card"
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedId(c.id)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedId(c.id)}
                role="button"
                tabIndex={0}
              >
                <p style={{ margin: 0, fontWeight: 500 }}>
                  {formatMonth(c.month)} – {brandName(c)} {modelName(c)}
                </p>
                <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--text-muted)" }}>{c.submissionCount} inzendingen</p>
              </div>
            ))}
          </div>
        </>
      )}

      {createModalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setCreateModalOpen(false)}>
          <div className="card modal-content" style={{ maxWidth: 360 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: "0 0 12px" }}>{t("newChallenge")}</h3>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem" }}>{t("brand")}</label>
            <select
              className="input"
              value={selectedBrandId}
              onChange={(e) => {
                setSelectedBrandId(e.target.value);
                setSelectedModelId("");
              }}
              style={{ width: "100%", marginBottom: "12px" }}
            >
              <option value="">{t("selectModel")}</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {lang === "nl" ? b.nameNl : b.nameEn}
                </option>
              ))}
            </select>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem" }}>{t("model")}</label>
            <select
              className="input"
              value={selectedModelId}
              onChange={(e) => setSelectedModelId(e.target.value)}
              style={{ width: "100%", marginBottom: "12px" }}
            >
              <option value="">{t("selectModel")}</option>
              {brands
                .find((b) => b.id === selectedBrandId)
                ?.models?.map((m) => (
                  <option key={m.id} value={m.id}>
                    {lang === "nl" ? m.nameNl : m.nameEn}
                  </option>
                ))}
            </select>
            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
              <button type="button" className="btn btn-primary" onClick={handleCreateChallenge} disabled={!selectedModelId || creating}>
                {t("createChallenge")}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setCreateModalOpen(false)}>
                {t("cancel")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
