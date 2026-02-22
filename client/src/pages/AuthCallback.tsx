import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { authApi } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    localStorage.setItem("token", token);
    authApi
      .me()
      .then((user) => {
        login(user, token);
        navigate("/", { replace: true });
      })
      .catch(() => navigate("/login", { replace: true }));
  }, [token, login, navigate]);

  return (
    <div className="app-shell" style={{ paddingTop: "3rem", textAlign: "center" }}>
      <p>Logging you in…</p>
    </div>
  );
}
