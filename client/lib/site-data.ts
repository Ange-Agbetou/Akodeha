export type PublicationStatus = "published" | "draft";

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  status: PublicationStatus;
  publishStart: string;
  publishEnd: string;
  createdAt: string;
}

export interface EventItem {
  id: string;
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
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
  archived: boolean;
}

export interface SiteSettings {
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
}

const NEWS_KEY = "paroisse-news";
const EVENTS_KEY = "paroisse-events";
const MESSAGES_KEY = "paroisse-messages";
const SETTINGS_KEY = "paroisse-settings";
const SEEDED_KEY = "paroisse-seeded";
const SITE_DATA_UPDATED_EVENT = "site-data-updated";

const defaultNews: NewsItem[] = [
  {
    id: "news-1",
    title: "Célébration de Saint Ambroise",
    summary: "Une journée exceptionnelle dédiée au saint patron de notre paroisse.",
    content: "La communauté s'est réunie dans la joie pour une célébration solennelle marquée par la prière, le chant et le partage fraternel.",
    image: "https://images.unsplash.com/photo-1470481852059-dac82895fc38?w=800&h=600&fit=crop",
    status: "published",
    publishStart: "2025-01-01",
    publishEnd: "2026-12-31",
    createdAt: "2025-01-01T08:00:00.000Z",
  },
  {
    id: "news-2",
    title: "Nouvelle Croix Processionnelle",
    summary: "L'arrivée d'une magnifique croix processionnelle restaurée.",
    content: "Cette nouvelle croix accompagnera désormais les grandes célébrations liturgiques de la paroisse.",
    image: "https://images.unsplash.com/photo-1470552944068-d66d85cec554?w=800&h=600&fit=crop",
    status: "published",
    publishStart: "2025-01-02",
    publishEnd: "2026-12-31",
    createdAt: "2025-01-02T08:00:00.000Z",
  },
  {
    id: "news-3",
    title: "Activités Caritatives 2025",
    summary: "Les projets d'aide communautaire pour la nouvelle année.",
    content: "La paroisse renforce ses actions de solidarité avec plusieurs initiatives en faveur des familles et des jeunes.",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop",
    status: "draft",
    publishStart: "2025-01-10",
    publishEnd: "2026-12-31",
    createdAt: "2025-01-03T08:00:00.000Z",
  },
];

const defaultEvents: EventItem[] = [
  {
    id: "event-1",
    title: "Messe Dominicale",
    description: "Célébration eucharistique de la communauté paroissiale.",
    image: "https://images.unsplash.com/photo-1470081143876-7c79f8daca8c?w=800&h=600&fit=crop",
    location: "Église Principale",
    time: "09:00",
    eventDate: "2026-01-12",
    status: "published",
    publishStart: "2025-01-01",
    publishEnd: "2026-12-31",
    createdAt: "2025-01-01T08:00:00.000Z",
  },
  {
    id: "event-2",
    title: "Catéchèse",
    description: "Rencontre de formation et d'accompagnement des enfants.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    location: "Salle Paroissiale",
    time: "10:30",
    eventDate: "2026-01-15",
    status: "published",
    publishStart: "2025-01-01",
    publishEnd: "2026-12-31",
    createdAt: "2025-01-02T08:00:00.000Z",
  },
  {
    id: "event-3",
    title: "Pèlerinage Spirituel",
    description: "Temps fort de prière, de méditation et de communion fraternelle.",
    image: "https://images.unsplash.com/photo-1552066092-d3340e1f6f7d?w=800&h=600&fit=crop",
    location: "Sanctuaire Local",
    time: "08:00",
    eventDate: "2026-02-02",
    status: "published",
    publishStart: "2025-01-05",
    publishEnd: "2026-12-31",
    createdAt: "2025-01-03T08:00:00.000Z",
  },
];

const defaultMessages: ContactMessage[] = [
  {
    id: "message-1",
    name: "Jean Dupont",
    email: "jean@example.com",
    phone: "+229 00 00 11 22",
    subject: "Question sur les horaires",
    message: "Quels sont les horaires de messe le dimanche ?",
    createdAt: "2025-01-10T10:30:00.000Z",
    read: false,
    archived: false,
  },
  {
    id: "message-2",
    name: "Marie Martin",
    email: "marie@example.com",
    phone: "+229 00 00 22 33",
    subject: "Demande de renseignements",
    message: "Je suis nouvelle dans la ville et j'aimerais connaître les activités de la paroisse.",
    createdAt: "2025-01-09T15:00:00.000Z",
    read: true,
    archived: false,
  },
];

const defaultSettings: SiteSettings = {
  siteName: "Paroisse Saint Ambroise d'Akodéha",
  siteSlogan: "Une communauté de foi, d'espérance et de charité",
  address: "Akodéha, Bénin",
  phone: "+229 00 00 00 00",
  email: "contact@paroisse.com",
  gpsLat: "6.4077",
  gpsLng: "1.8819",
  googleMapsUrl: "https://www.google.com/maps?q=6.4077,1.8819&z=15&output=embed",
  massSchedules: "Lundi - Vendredi: 06:30, 18:00\nSamedi: 06:30, 18:30\nDimanche: 07:00, 09:00, 16:00, 18:30",
  facebook: "",
  instagram: "",
  youtube: "",
  dioceseGroup: "",
  dioceseName: "Diocèse de Lokossa",
  parishName: "Paroisse Sainte-Ambroise",
};

function hasWindow() {
  return typeof window !== "undefined";
}

function dispatchUpdate() {
  if (hasWindow()) {
    window.dispatchEvent(new Event(SITE_DATA_UPDATED_EVENT));
  }
}

function safeRead<T>(key: string, fallback: T): T {
  if (!hasWindow()) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (!hasWindow()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
  dispatchUpdate();
}

function generateId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function ensureSeededSiteData() {
  if (!hasWindow()) return;
  if (window.localStorage.getItem(SEEDED_KEY)) return;

  window.localStorage.setItem(NEWS_KEY, JSON.stringify(defaultNews));
  window.localStorage.setItem(EVENTS_KEY, JSON.stringify(defaultEvents));
  window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(defaultMessages));
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(defaultSettings));
  window.localStorage.setItem(SEEDED_KEY, "true");
}

export function subscribeToSiteDataUpdates(listener: () => void) {
  if (!hasWindow()) return () => undefined;

  window.addEventListener(SITE_DATA_UPDATED_EVENT, listener);
  window.addEventListener("storage", listener);

  return () => {
    window.removeEventListener(SITE_DATA_UPDATED_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

function sortByCreatedAtDesc<T extends { createdAt: string }>(items: T[]) {
  return [...items].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getNews() {
  ensureSeededSiteData();
  return sortByCreatedAtDesc(safeRead(NEWS_KEY, defaultNews));
}

export function saveNews(news: NewsItem[]) {
  write(NEWS_KEY, sortByCreatedAtDesc(news));
}

export function upsertNewsItem(item: Omit<NewsItem, "id" | "createdAt"> & { id?: string; createdAt?: string }) {
  const news = getNews();
  const newsItem: NewsItem = {
    ...item,
    id: item.id ?? generateId("news"),
    createdAt: item.createdAt ?? new Date().toISOString(),
  };

  const existingIndex = news.findIndex((entry) => entry.id === newsItem.id);
  if (existingIndex >= 0) {
    news[existingIndex] = newsItem;
  } else {
    news.unshift(newsItem);
  }
  saveNews(news);
}

export function deleteNewsItem(id: string) {
  saveNews(getNews().filter((item) => item.id !== id));
}

export function getEvents() {
  ensureSeededSiteData();
  return sortByCreatedAtDesc(safeRead(EVENTS_KEY, defaultEvents));
}

export function saveEvents(events: EventItem[]) {
  write(EVENTS_KEY, sortByCreatedAtDesc(events));
}

export function upsertEventItem(item: Omit<EventItem, "id" | "createdAt"> & { id?: string; createdAt?: string }) {
  const events = getEvents();
  const eventItem: EventItem = {
    ...item,
    id: item.id ?? generateId("event"),
    createdAt: item.createdAt ?? new Date().toISOString(),
  };

  const existingIndex = events.findIndex((entry) => entry.id === eventItem.id);
  if (existingIndex >= 0) {
    events[existingIndex] = eventItem;
  } else {
    events.unshift(eventItem);
  }
  saveEvents(events);
}

export function deleteEventItem(id: string) {
  saveEvents(getEvents().filter((item) => item.id !== id));
}

export function getContactMessages() {
  ensureSeededSiteData();
  return sortByCreatedAtDesc(safeRead(MESSAGES_KEY, defaultMessages));
}

export function saveContactMessages(messages: ContactMessage[]) {
  write(MESSAGES_KEY, sortByCreatedAtDesc(messages));
}

export function addContactMessage(input: Omit<ContactMessage, "id" | "createdAt" | "read" | "archived">) {
  const messages = getContactMessages();
  const nextMessage: ContactMessage = {
    ...input,
    id: generateId("message"),
    createdAt: new Date().toISOString(),
    read: false,
    archived: false,
  };

  saveContactMessages([nextMessage, ...messages]);
}

export function updateContactMessage(id: string, patch: Partial<ContactMessage>) {
  saveContactMessages(
    getContactMessages().map((item) => (item.id === id ? { ...item, ...patch } : item)),
  );
}

export function deleteContactMessage(id: string) {
  saveContactMessages(getContactMessages().filter((item) => item.id !== id));
}

export function getSiteSettings() {
  ensureSeededSiteData();
  return safeRead(SETTINGS_KEY, defaultSettings);
}

export function saveSiteSettings(settings: SiteSettings) {
  write(SETTINGS_KEY, settings);
}

export function isWithinPublicationWindow(start: string, end: string) {
  const now = new Date();
  const startDate = start ? new Date(`${start}T00:00:00`) : null;
  const endDate = end ? new Date(`${end}T23:59:59`) : null;

  if (startDate && now < startDate) return false;
  if (endDate && now > endDate) return false;
  return true;
}

export function getActiveNews() {
  return getNews().filter(
    (item) => item.status === "published" && isWithinPublicationWindow(item.publishStart, item.publishEnd),
  );
}

export function getActiveEvents() {
  return getEvents().filter(
    (item) => item.status === "published" && isWithinPublicationWindow(item.publishStart, item.publishEnd),
  );
}
