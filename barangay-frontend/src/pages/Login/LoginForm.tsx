import { useState } from "react";
import {
  IonButton,
  IonSpinner,
  IonCheckbox,
  IonLabel,
  IonToast,
} from "@ionic/react";
import { personOutline, lockClosedOutline } from "ionicons/icons";
import FormInput from "../../components/FormInput";

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setToastMessage("Please enter your username and password.");
      setShowToast(true);
      return;
    }
    setLoading(true);
    try {
      // Replace with your real API call later:
      // const res = await fetch("https://your-api.com/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ username, password }),
      // });
      // const data = await res.json();
      await new Promise((r) => setTimeout(r, 1500));
      setToastMessage("Login successful!");
    } catch (err) {
      setToastMessage("Login failed. Please try again.");
    } finally {
      setLoading(false);
      setShowToast(true);
      setPassword(""); // clear password from memory after attempt
    }
  };

  return (
    <>
      <FormInput
        label="Username / Resident ID"
        placeholder="Enter your username"
        value={username}
        onChange={setUsername}
        icon={personOutline}
        autocomplete="username"
      />
      <FormInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChange={setPassword}
        icon={lockClosedOutline}
        type="password"
        autocomplete="current-password"
      />

      <div className="login-options">
        <label className="remember-me">
          <IonCheckbox
            checked={rememberMe}
            onIonChange={(e) => setRememberMe(e.detail.checked)}
          />
          <IonLabel>Remember me</IonLabel>
        </label>
        <a href="/forgot-password" className="forgot-link">
          Forgot Password?
        </a>
      </div>

      <IonButton
        expand="block"
        className="login-btn"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <>
            <IonSpinner name="crescent" />
            <span style={{ marginLeft: "8px" }}>Signing in...</span>
          </>
        ) : (
          "Sign In"
        )}
      </IonButton>

      <div className="divider">
        <span className="divider-line" />
        <span className="divider-text">or</span>
        <span className="divider-line" />
      </div>

      <IonButton
        expand="block"
        fill="outline"
        className="register-btn"
        routerLink="/register"
      >
        Register as New Resident
      </IonButton>

      <IonToast
        isOpen={showToast}
        onDidDismiss={() => setShowToast(false)}
        message={toastMessage}
        duration={2500}
        position="top"
        color={toastMessage.includes("successful") ? "success" : "danger"}
      />
    </>
  );
};

export default LoginForm;