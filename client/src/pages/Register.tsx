import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { authApi, usersApi } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [usernameCheck, setUsernameCheck] = useState<"idle" | "checking" | "available" | "taken" | "invalid">("idle");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function checkUsername(value: string) {
    const raw = value.trim().toLowerCase();
    if (raw.length < 3) {
      setUsernameCheck("invalid");
      return;
    }
    setUsernameCheck("checking");
    try {
      const res = await usersApi.checkUsername(raw);
      setUsernameCheck(res.available ? "available" : "taken");
    } catch {
      setUsernameCheck("idle");
    }
  }

  useEffect(() => {
    const raw = username.trim().toLowerCase();
    if (raw.length < 3) {
      setUsernameCheck(raw.length > 0 ? "invalid" : "idle");
      return;
    }
    const t = setTimeout(() => checkUsername(username), 400);
    return () => clearTimeout(t);
  }, [username]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const raw = username.trim().toLowerCase();
    if (raw.length < 3) {
      setError(t("usernameMinLength"));
      return;
    }
    setLoading(true);
    try {
      const { token, user } = await authApi.register(email, password, raw);
      login(user, token);
      navigate("/", { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Registration failed";
      setError(message === "registration_full" ? t("registrationFull") : message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell" style={{ paddingTop: "2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 className="app-logo" style={{ margin: "0 0 0.5rem", fontSize: "1.75rem" }}>{t("appName")}</h1>
        <p style={{ margin: 0, color: "var(--text-muted)" }}>{t("register")}</p>
      </div>
      {error && <p style={{ color: "var(--accent)", marginBottom: "1rem" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="username">{t("username")}</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setUsernameCheck("idle"); }}
            placeholder="bijv. jan_auto"
            autoComplete="username"
            style={{ textTransform: "lowercase" }}
          />
          {usernameCheck === "available" && <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "var(--accent)" }}>{t("usernameAvailable")}</p>}
          {usernameCheck === "taken" && <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "#e74c3c" }}>{t("usernameTaken")}</p>}
          {usernameCheck === "invalid" && username.trim().length > 0 && <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "#e74c3c" }}>{t("usernameRules")}</p>}
        </div>
        <div className="input-group">
          <label htmlFor="email">{t("email")}</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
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
            autoComplete="new-password"
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "…" : t("register")}
        </button>
      </form>
      <p style={{ marginTop: "1.5rem", textAlign: "center", color: "var(--text-muted)" }}>
        <Link to="/login">{t("login")}</Link>
      </p>
    </div>
  );
}
