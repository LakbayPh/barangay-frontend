import { IonIcon } from "@ionic/react";
import { locationOutline, chevronForwardOutline } from "ionicons/icons";
import { useHistory } from "react-router-dom";
import { Event } from "../types";

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const history = useHistory();

  return (
    <button
      className="event-card"
      onClick={() => history.push(`/events/${event.id}`)}
    >
      {/* Date Box */}
      <div className="event-date-box">
        <span className="event-month">{event.month}</span>
        <span className="event-day">{event.day}</span>
      </div>

      {/* Event Info */}
      <div className="event-info">
        <h4 className="event-title">{event.title}</h4>
        <span className="event-time">
          {event.weekday} • {event.time}
        </span>
        <span className="event-location">
          <IonIcon icon={locationOutline} />
          {event.location}
        </span>
      </div>

      {/* Arrow */}
      <IonIcon icon={chevronForwardOutline} className="event-arrow" />
    </button>
  );
};

export default EventCard;