import { IonHeader, IonToolbar, IonButton, IonIcon, IonBadge } from "@ionic/react";
import { notificationsOutline } from "ionicons/icons";

interface AppHeaderProps {
  notificationCount?: number;
}

const AppHeader: React.FC<AppHeaderProps> = ({ notificationCount = 0 }) => {
  return (
    <IonHeader className="app-header">
      <IonToolbar className="app-toolbar">
        {/* Logo + Branding */}
        <div className="header-brand">
          <div className="header-logo">
            <svg width="44" height="44" viewBox="0 0 56 56" fill="none">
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
          <div className="header-text">
            <span className="header-title">BARANGAY SAN ISIDRO</span>
            <span className="header-subtitle">City of Example</span>
          </div>
        </div>

        {/* Notification Bell */}
        <div className="header-actions" slot="end">
          <IonButton fill="clear" className="notif-btn" routerLink="/notifications">
            <div className="notif-wrapper">
              <IonIcon icon={notificationsOutline} className="notif-icon" />
              {notificationCount > 0 && (
                <IonBadge className="notif-badge">{notificationCount}</IonBadge>
              )}
            </div>
          </IonButton>
        </div>
      </IonToolbar>
    </IonHeader>
  );
};

export default AppHeader;