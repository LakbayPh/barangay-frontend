import { IonContent, IonPage } from "@ionic/react";
import './LoginPage.css';
import LoginForm from "./LoginForm";

const LoginPage: React.FC = () => {
  return (
    <IonPage>
      <IonContent fullscreen className="login-content">
        {/* Background */}
        <div className="login-bg">
          <div className="bg-shape bg-shape-1" />
          <div className="bg-shape bg-shape-2" />
          <div className="bg-pattern" />
        </div>

        <div className="login-wrapper">
          {/* Branding */}
          <div className="login-header">
            <div className="logo-ring">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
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

            <div className="login-brand">
              <h1 className="brand-name">BARANGAY SAN ISIDRO</h1>
              <p className="brand-sub">City of Example</p>
            </div>

            <p className="login-title-text">Resident Portal</p>
          </div>

          {/* Card */}
          <div className="login-card">
            <h2 className="card-heading">Welcome Back</h2>
            <p className="card-subheading">Sign in to access barangay services</p>
            <LoginForm />
          </div>

          {/* Footer */}
          <div className="login-footer">
            <p>Need help? Call the Barangay Hall</p>
            <a href="tel:+63000000000" className="footer-phone">
              (02) 000-0000
            </a>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;