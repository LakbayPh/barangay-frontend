import { IonContent, IonPage } from "@ionic/react";
import AppHeader from "../../components/AppHeader";
import BottomNav from "../../components/BottomNav";
import SideNav from "../../components/SideNav";
import DashboardContent from "./DashboardContent";
import "./DashboardPage.css";

const DashboardPage: React.FC = () => {
  return (
    <IonPage className="dashboard-page-root">
      <SideNav />
      <div className="dashboard-main">
        <AppHeader notificationCount={1} />
        <IonContent fullscreen className="dashboard-page">
          <DashboardContent />
        </IonContent>
        <BottomNav />
      </div>
    </IonPage>
  );
};

export default DashboardPage;