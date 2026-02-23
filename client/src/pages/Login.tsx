import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { authApi } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get("error") === "registration_full") {
      setError(t("registrationFull"));
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams, t]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token, user } = await authApi.login(emailOrUsername, password);
      login(user, token);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell" style={{ paddingTop: "2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 className="app-logo" style={{ margin: "0 0 0.5rem", fontSize: "1.75rem" }}>{t("appName")}</h1>
        <p style={{ margin: 0, color: "var(--text-muted)" }}>{t("login")}</p>
      </div>
      {error && <p style={{ color: "var(--accent)", marginBottom: "1rem" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="login">{t("emailOrUsername")}</label>
          <input
            id="login"
            type="text"
            value={emailOrUsername}
            onChange={(e) => setEmailOrUsername(e.target.value)}
            required
            autoComplete="username"
            placeholder={t("emailOrUsernamePlaceholder")}
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">{t("password")}</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "…" : t("login")}
        </button>
      </form>
      <p style={{ marginTop: "1.5rem", textAlign: "center", color: "var(--text-muted)" }}>
        <Link to="/register">{t("register")}</Link>
      </p>
    </div>
  );
}
