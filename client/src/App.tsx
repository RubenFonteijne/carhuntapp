import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import LoadingSpinner from "./components/LoadingSpinner";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthCallback from "./pages/AuthCallback";
import Dashboard from "./pages/Dashboard";
import AddSpot from "./pages/AddSpot";
import MySpots from "./pages/MySpots";
import Profile from "./pages/Profile";
import BrandDetail from "./pages/BrandDetail";
import Friends from "./pages/Friends";
import UserProfile from "./pages/UserProfile";
import DreamGarage from "./pages/DreamGarage";
import Achievements from "./pages/Achievements";
import MonthlyChallenge from "./pages/MonthlyChallenge";

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="app-shell"><LoadingSpinner /></div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function ProfileRedirect() {
  const { user } = useAuth();
  if (user?.username) return <Navigate to={`/${user.username}`} replace />;
  return <Profile />;
}

function NavigateToProfile() {
  const { username } = useParams<{ username: string }>();
  if (username) return <Navigate to={`/${username}`} replace />;
  return <Navigate to="/" replace />;
}

function ProfileOrUserProfile() {
  const { username } = useParams<{ username: string }>();
  const { user } = useAuth();
  const isOwn = Boolean(username && user?.username && username.toLowerCase() === user.username.toLowerCase());
  if (isOwn) return <Profile />;
  return <UserProfile />;
}

function AppRoutes() {
  const { user, loading } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="add" element={<AddSpot />} />
        <Route path="spots" element={<Navigate to="/spots/brands" replace />} />
        <Route path="spots/brands" element={<MySpots />} />
        <Route path="spots/brands/:slug" element={<BrandDetail />} />
        <Route path=":username/brands/:slug" element={<BrandDetail />} />
        <Route path=":username/droomgarage" element={<DreamGarage />} />
        <Route path="profile" element={<ProfileRedirect />} />
        <Route path="friends" element={<Friends />} />
        <Route path="challenge" element={<MonthlyChallenge />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="user/:username" element={<NavigateToProfile />} />
        <Route path=":username" element={<ProfileOrUserProfile />} />
      </Route>
      <Route path="*" element={<Navigate to={user && !loading ? "/" : "/login"} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
