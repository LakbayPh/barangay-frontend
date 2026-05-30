export interface BannerSlide {
  id: string;
  tag: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
}

export interface Event {
  id: string;
  title: string;
  day: string;
  month: string;
  time: string;
  weekday: string;
  location: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  image: string;
  bgColor: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  route: string;
  color: string;
}