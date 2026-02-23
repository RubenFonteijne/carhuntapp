import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { brandsApi, spotsApi, type Brand } from "../api/client";
import AchievementUnlockedModal from "../components/AchievementUnlockedModal";

const MAX_SIZE_1080P = 1920; // longest side max 1920px (1080p)
const JPEG_QUALITY = 0.88;

function resizeImageTo1080p(file: File): Promise<File> {
  return new Promise((resolve, _reject) => {
    if (!file.type.startsWith("image/")) {
      resolve(file);
      return;
    }
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const { width, height } = img;
      if (width <= MAX_SIZE_1080P && height <= MAX_SIZE_1080P) {
        resolve(file);
        return;
      }
      const scale = MAX_SIZE_1080P / Math.max(width, height);
      const w = Math.round(width * scale);
      const h = Math.round(height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
          resolve(new File([blob], name, { type: "image/jpeg" }));
        },
        "image/jpeg",
        JPEG_QUALITY
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

export default function AddSpot() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrandId, setSelectedBrandId] = useState("");
  const [modelId, setModelId] = useState("");
  const [year, setYear] = useState("");
  const [location, setLocation] = useState("");
  const [color, setColor] = useState("");
  const [notes, setNotes] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [newAchievements, setNewAchievements] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    brandsApi.list().then(setBrands).catch(() => {});
  }, []);

  useEffect(() => {
    setModelId("");
  }, [selectedBrandId]);

  const brand = brands.find((b) => b.id === selectedBrandId);
  const models = brand?.models ?? [];
  const name = (b: { nameNl: string; nameEn: string }) => (i18n.language === "nl" ? b.nameNl : b.nameEn);

  function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    } else {
      setPhotoFile(null);
      setPhotoPreview(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!photoFile || !modelId) {
      setError(!photoFile ? t("photo") + " required" : "Model required");
      return;
    }
    setError("");
    setLoading(true);
    const form = new FormData();
    const fileToUpload = await resizeImageTo1080p(photoFile);
    form.append("photo", fileToUpload);
    form.append("modelId", modelId);
    if (year) form.append("year", year);
    if (location) form.append("location", location);
    if (color) form.append("color", color);
    if (notes) form.append("notes", notes);
    try {
      const res = await spotsApi.create(form);
      if (res.newAchievements.length > 0) {
        setNewAchievements(res.newAchievements);
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>{t("addSpotTitle")}</h1>
      </header>
      {newAchievements.length > 0 && (
        <AchievementUnlockedModal
          achievementKeys={newAchievements}
          onClose={() => { setNewAchievements([]); navigate("/", { replace: true }); }}
        />
      )}
      {error && <p style={{ color: "var(--accent)", marginBottom: "1rem" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>{t("photo")} *</label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={onPhotoChange}
            style={{ display: "none" }}
          />
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: "100%", padding: "1.5rem", borderRadius: "var(--radius)" }}
            onClick={() => fileInputRef.current?.click()}
          >
            {photoPreview ? (
              <img src={photoPreview} alt="Preview" style={{ maxWidth: "100%", maxHeight: "200px", objectFit: "contain" }} />
            ) : (
              <><FontAwesomeIcon icon={faCamera} style={{ marginRight: "8px" }} />{t("photo")}</>
            )}
          </button>
          <p style={{ margin: "8px 0 0", fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {t("photoDisclaimer")}
          </p>
        </div>
        <div className="input-group">
          <label>{t("brand")}</label>
          <select
            value={selectedBrandId}
            onChange={(e) => setSelectedBrandId(e.target.value)}
            required
          >
            <option value="">—</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>{name(b)}</option>
            ))}
          </select>
        </div>
        <div className="input-group">
          <label>{t("model")}</label>
          <select
            value={modelId}
            onChange={(e) => setModelId(e.target.value)}
            required
            disabled={!selectedBrandId}
          >
            <option value="">—</option>
            {models.map((m) => (
              <option key={m.id} value={m.id}>{name(m)}</option>
            ))}
          </select>
        </div>
        <div className="input-group">
          <label>{t("year")}</label>
          <input
            type="number"
            min="1900"
            max={new Date().getFullYear() + 1}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="e.g. 2020"
          />
        </div>
        <div className="input-group">
          <label>{t("location")}</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City or place"
          />
        </div>
        <div className="input-group">
          <label>{t("color")}</label>
          <input type="text" value={color} onChange={(e) => setColor(e.target.value)} placeholder="e.g. Black" />
        </div>
        <div className="input-group">
          <label>{t("notes")}</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "…" : t("save")}
        </button>
      </form>
    </>
  );
}
