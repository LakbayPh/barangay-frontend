import { IonIcon } from "@ionic/react";
import {
  homeOutline,
  home,
  megaphoneOutline,
  megaphone,
  calendarOutline,
  calendar,
  businessOutline,
  business,
  peopleOutline,
  people,
  documentTextOutline,
  documentText,
  settingsOutline,
  settings,
  logOutOutline,
} from "ionicons/icons";
import { useLocation, useHistory } from "react-router-dom";
import "./SideNav.css";

const navItems = [
  {
    id: "home",
    label: "Home",
    route: "/dashboard",
    icon: homeOutline,
    activeIcon: home,
  },
  {
    id: "announcements",
    label: "Updates",
    route: "/announcements",
    icon: megaphoneOutline,
    activeIcon: megaphone,
  },
  {
    id: "events",
    label: "Events",
    route: "/events",
    icon: calendarOutline,
    activeIcon: calendar,
  },
  {
    id: "services",
    label: "Services",
    route: "/services",
    icon: businessOutline,
    activeIcon: business,
  },
  {
    id: "officials",
    label: "Officials",
    route: "/officials",
    icon: peopleOutline,
    activeIcon: people,
  },
  {
    id: "forms",
    label: "Forms",
    route: "/forms",
    icon: documentTextOutline,
    activeIcon: documentText,
  },
];

const bottomItems = [
  {
    id: "settings",
    label: "Settings",
    route: "/settings",
    icon: settingsOutline,
    activeIcon: settings,
  },
];

const SideNav: React.FC = () => {
  const location = useLocation();
  const history = useHistory();

  return (
    <aside className="sidenav">
      {/* Logo */}
      <div className="sidenav-logo">
        <div className="sidenav-logo-icon">
          <svg width="36" height="36" viewBox="0 0 56 56" fill="none">
            <path
              d="M28 4L6 14v14c0 12.5 9.4 24.2 22 27 12.6-2.8 22-14.5 22-27V14L28 4z"
              fill="#1a3a6b"
              stroke="#facc15"
              strokeWidth="2"
            />
            <path
              d="M28 10L10 19v10c0 9.8 7.4 19 18 21.2C39.6 48 47 38.8 47 29V19L28 10z"
              fill="#1e4db7"
            />
            <circle cx="28" cy="26" r="5" fill="#facc15" />
            <path
              d="M28 16v3M28 33v3M18 26h3M35 26h3M21 19l2 2M33 31l2 2M21 33l2-2M33 21l2-2"
              stroke="#facc15"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect x="24" y="29" width="8" height="6" rx="1" fill="#facc15" opacity="0.9" />
            <rect x="26" y="31" width="2" height="4" fill="#1e4db7" />
            <rect x="29" y="31" width="2" height="2" fill="#1e4db7" />
          </svg>
        </div>
        <div className="sidenav-logo-text">
          <span className="sidenav-logo-title">BARANGAY</span>
          <span className="sidenav-logo-subtitle">SAN ISIDRO</span>
        </div>
      </div>

      {/* Main Nav Items */}
      <nav className="sidenav-nav">
        <p className="sidenav-section-label">MAIN MENU</p>
        {navItems.map((item) => {
          const isActive = location.pathname === item.route;
          return (
            <button
              key={item.id}
              className={`sidenav-item ${isActive ? "active" : ""}`}
              onClick={() => history.push(item.route)}
            >
              <IonIcon
                icon={isActive ? item.activeIcon : item.icon}
                className="sidenav-item-icon"
              />
              <span className="sidenav-item-label">{item.label}</span>
              {isActive && <div className="sidenav-active-bar" />}
            </button>
          );
        })}
      </nav>

      {/* Bottom Items */}
      <div className="sidenav-bottom">
        <p className="sidenav-section-label">ACCOUNT</p>
        {bottomItems.map((item) => {
          const isActive = location.pathname === item.route;
          return (
            <button
              key={item.id}
              className={`sidenav-item ${isActive ? "active" : ""}`}
              onClick={() => history.push(item.route)}
            >
              <IonIcon
                icon={isActive ? item.activeIcon : item.icon}
                className="sidenav-item-icon"
              />
              <span className="sidenav-item-label">{item.label}</span>
            </button>
          );
        })}
        <button
          className="sidenav-item sidenav-logout"
          onClick={() => history.push("/login")}
        >
          <IonIcon icon={logOutOutline} className="sidenav-item-icon" />
          <span className="sidenav-item-label">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default SideNav;