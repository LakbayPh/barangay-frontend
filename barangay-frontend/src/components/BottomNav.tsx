import { IonIcon, IonLabel } from "@ionic/react";
import {
  homeOutline,
  home,
  megaphoneOutline,
  megaphone,
  calendarOutline,
  calendar,
  businessOutline,
  business,
  menuOutline,
} from "ionicons/icons";
import { useLocation, useHistory } from "react-router-dom";

const tabs = [
  {
    id: "home",
    label: "Home",
    route: "/dashboard",
    icon: homeOutline,
    activeIcon: home,
  },
  {
    id: "updates",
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
    id: "menu",
    label: "Menu",
    route: "/menu",
    icon: menuOutline,
    activeIcon: menuOutline,
  },
];

const BottomNav: React.FC = () => {
  const location = useLocation();
  const history = useHistory();

  return (
    <div className="bottom-nav">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.route;
        return (
          <button
            key={tab.id}
            className={`bottom-nav-item ${isActive ? "active" : ""}`}
            onClick={() => history.push(tab.route)}
          >
            <IonIcon
              icon={isActive ? tab.activeIcon : tab.icon}
              className="bottom-nav-icon"
            />
            <IonLabel className="bottom-nav-label">{tab.label}</IonLabel>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;