import FeaturedBanner from "../../components/FeaturedBanner";
import QuickActions from "../../components/QuickActions";
import EventCard from "../../components/EventCard";
import AnnouncementCard from "../../components/AnnouncementCard";
import { BannerSlide, Event, Announcement } from "../../types";

const bannerSlides: BannerSlide[] = [
  {
    id: "1",
    tag: "Featured Announcement",
    title: "Community Cleanup Drive",
    date: "May 18, 2024 (Sat) • 7:00 AM",
    location: "Covered Court",
    description:
      "Let's keep our barangay clean and green! Everyone is encouraged to participate.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80",
  },
  {
    id: "2",
    tag: "Health Notice",
    title: "Free Vaccination for Children and Adults",
    date: "May 15, 2024 (Wed) • 8:00 AM",
    location: "Health Center",
    description:
      "Free vaccines available for all residents. Bring your health booklet and valid ID.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80",
  },
  {
    id: "3",
    tag: "Community Meeting",
    title: "Barangay Assembly on June 2, 2024",
    date: "June 2, 2024 (Sun) • 9:00 AM",
    location: "Multi-purpose Hall",
    description:
      "All residents are invited to attend the quarterly barangay assembly meeting.",
    image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&q=80",
  },
];

const upcomingEvents: Event[] = [
  {
    id: "1",
    title: "Vaccination Schedule",
    day: "15",
    month: "MAY",
    weekday: "Wed",
    time: "8:00 AM",
    location: "Health Center",
  },
  {
    id: "2",
    title: "Community Cleanup Drive",
    day: "18",
    month: "MAY",
    weekday: "Sat",
    time: "7:00 AM",
    location: "Covered Court",
  },
  {
    id: "3",
    title: "Barangay Assembly",
    day: "02",
    month: "JUN",
    weekday: "Sun",
    time: "9:00 AM",
    location: "Multi-purpose Hall",
  },
];

const announcements: Announcement[] = [
  {
    id: "1",
    title: "Free Vaccination for Children and Adults",
    date: "May 15, 2024",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=200&q=80",
    bgColor: "#22c55e",
  },
  {
    id: "2",
    title: "Barangay Assembly on June 2, 2024",
    date: "May 10, 2024",
    image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=200&q=80",
    bgColor: "#a855f7",
  },
  {
    id: "3",
    title: "Community Cleanup Drive This Saturday",
    date: "May 8, 2024",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=200&q=80",
    bgColor: "#3b82f6",
  },
];

const DashboardContent: React.FC = () => {
  return (
    <div className="dashboard-content">
      {/* Featured Banner */}
      <FeaturedBanner slides={bannerSlides} />

      {/* Quick Actions */}
      <QuickActions />

      {/* Two column grid on desktop, single column on mobile */}
      <div className="dashboard-two-col">

        {/* Upcoming Events */}
        <div className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Upcoming Events</h3>
            <a href="/events" className="section-view-all">
              View All
            </a>
          </div>
          <div className="events-list">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>

        {/* Latest Announcements */}
        <div className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Latest Announcements</h3>
            <a href="/announcements" className="section-view-all">
              View All
            </a>
          </div>
          <div className="announcements-list">
            {announcements.map((announcement) => (
              <AnnouncementCard
                key={announcement.id}
                announcement={announcement}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardContent;