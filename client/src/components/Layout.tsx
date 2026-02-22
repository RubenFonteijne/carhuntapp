import { Outlet, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThLarge, faCirclePlus, faCar, faUser, faUsers } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { path: "/", labelKey: "home", icon: faThLarge },
  { path: "/spots/brands", labelKey: "mySpots", icon: faCar },
  { path: "/add", labelKey: "addSpot", icon: faCirclePlus, cta: true },
  { path: "profile", labelKey: "profile", icon: faUser }, // path resolved dynamically
  { path: "/friends", labelKey: "friends", icon: faUsers },
];

export default function Layout() {
  const { t } = useTranslation();
  const location = useLocation();
  const { user } = useAuth();
  const profilePath = user?.username ? `/${user.username}` : "/profile";

  const navItemsResolved = navItems.map((item) =>
    item.path === "profile" ? { ...item, path: profilePath } : item
  );

  return (
    <>
      <main className="app-shell">
        <Outlet />
      </main>
      <nav className="nav-bottom" aria-label="Main">
        {navItemsResolved.map(({ path, labelKey, icon, cta }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => {
              const isOwnProfilePath = path === profilePath && (location.pathname === profilePath || location.pathname.startsWith(profilePath + "/"));
              const segment = location.pathname.slice(1).split("/")[0].toLowerCase();
              const isReservedPath = ["add", "friends", "profile", "achievements", "spots"].includes(segment);
              const isOtherUserProfile = /^\/[^/]+$/.test(location.pathname) && !isReservedPath && user?.username && segment !== user.username.toLowerCase();
              const active =
                path === profilePath
                  ? isOwnProfilePath
                  : path === "/friends"
                    ? isActive && !isOtherUserProfile
                    : isActive || (path !== "/" && location.pathname.startsWith(path));
              return [active ? "active" : "", cta ? "nav-cta" : ""].filter(Boolean).join(" ");
            }}
            end={path === "/"}
          >
            <FontAwesomeIcon icon={icon} aria-hidden style={{ fontSize: cta ? "1.5rem" : "1.25rem" }} />
            {t(labelKey)}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
