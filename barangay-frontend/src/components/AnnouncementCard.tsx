import { IonIcon } from "@ionic/react";
import { chevronForwardOutline } from "ionicons/icons";
import { useHistory } from "react-router-dom";
import { Announcement } from "../types";

interface AnnouncementCardProps {
  announcement: Announcement;
}

const AnnouncementCard: React.FC<AnnouncementCardProps> = ({ announcement }) => {
  const history = useHistory();

  return (
    <button
      className="announcement-card"
      onClick={() => history.push(`/announcements/${announcement.id}`)}
    >
      {/* Thumbnail */}
      <div
        className="announcement-thumbnail"
        style={{ backgroundColor: announcement.bgColor }}
      >
        <img
          src={announcement.image}
          alt={announcement.title}
          className="announcement-image"
        />
      </div>

      {/* Info */}
      <div className="announcement-info">
        <h4 className="announcement-title">{announcement.title}</h4>
        <span className="announcement-date">{announcement.date}</span>
      </div>

      {/* Arrow */}
      <IonIcon icon={chevronForwardOutline} className="announcement-arrow" />
    </button>
  );
};

export default AnnouncementCard;