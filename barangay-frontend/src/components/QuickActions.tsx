import { IonIcon } from "@ionic/react";
import { useHistory } from "react-router-dom";
import {
  megaphoneOutline,
  calendarOutline,
  briefcaseOutline,
  peopleOutline,
  documentTextOutline,
} from "ionicons/icons";
import { QuickAction } from "../types";

const defaultActions: QuickAction[] = [
  {
    id: "1",
    label: "Announcements",
    icon: megaphoneOutline,
    route: "/announcements",
    color: "#3b82f6",
  },
  {
    id: "2",
    label: "Events",
    icon: calendarOutline,
    route: "/events",
    color: "#22c55e",
  },
  {
    id: "3",
    label: "Services",
    icon: briefcaseOutline,
    route: "/services",
    color: "#a855f7",
  },
  {
    id: "4",
    label: "Officials",
    icon: peopleOutline,
    route: "/officials",
    color: "#f97316",
  },
  {
    id: "5",
    label: "Forms",
    icon: documentTextOutline,
    route: "/forms",
    color: "#3b82f6",
  },
];

interface QuickActionsProps {
  actions?: QuickAction[];
}

const QuickActions: React.FC<QuickActionsProps> = ({
  actions = defaultActions,
}) => {
  const history = useHistory();

  return (
    <div className="quick-actions-section">
      <h3 className="section-title">Quick Actions</h3>
      <div className="quick-actions-grid">
        {actions.map((action) => (
          <button
            key={action.id}
            className="quick-action-item"
            onClick={() => history.push(action.route)}
          >
            <div
              className="quick-action-icon-wrapper"
              style={{ backgroundColor: `${action.color}18` }}
            >
              <IonIcon
                icon={action.icon}
                style={{ color: action.color }}
                className="quick-action-icon"
              />
            </div>
            <span className="quick-action-label">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;