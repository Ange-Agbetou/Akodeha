export type PublicationStatus = "published" | "draft";
export type UserStatus = "active" | "disabled";

export interface DemoResponse {
  message: string;
}

export interface UserDto {
  id: number;
  name: string;
  email: string;
  role: string;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface NewsDto {
  id: number;
  title: string;
  summary: string;
  content: string;
  image: string;
  status: PublicationStatus;
  publishStart: string;
  publishEnd: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventDto {
  id: number;
  title: string;
  description: string;
  image: string;
  location: string;
  time: string;
  eventDate: string;
  status: PublicationStatus;
  publishStart: string;
  publishEnd: string;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryItemDto {
  id: number;
  title: string;
  album: string;
  category: string;
  image: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UploadImageResponse {
  url: string;
  fileName: string;
  contentType: string;
  size: number;
}

export interface ContactMessageDto {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettingsDto {
  id: number;
  siteName: string;
  siteSlogan: string;
  address: string;
  phone: string;
  email: string;
  gpsLat: string;
  gpsLng: string;
  googleMapsUrl: string;
  massSchedules: string;
  facebook: string;
  instagram: string;
  youtube: string;
  dioceseGroup: string;
  dioceseName: string;
  parishName: string;
  updatedAt: string;
}

export interface WeeklyVisitPoint {
  date: string;
  visitors: number;
  visits: number;
}

export interface MonthlyStatsPoint {
  month: string;
  visits: number;
  messages: number;
}

export interface StatsDto {
  totalUsers: number;
  activeUsers: number;
  totalMessages: number;
  unreadMessages: number;
  totalNews: number;
  publishedNews: number;
  totalEvents: number;
  publishedEvents: number;
  totalGalleryItems: number;
  visibleGalleryItems: number;
  totalVisits: number;
  uniqueVisitors: number;
  visitsToday: number;
  weeklyVisits: WeeklyVisitPoint[];
  monthlyStats: MonthlyStatsPoint[];
  pageViews: Array<{ page: string; views: number }>;
}

export interface ApiErrorResponse {
  error: string;
  details?: unknown;
}
