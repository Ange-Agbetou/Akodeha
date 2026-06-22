import type {
  ContactMessageDto,
  EventDto,
  GalleryItemDto,
  NewsDto,
  SiteSettingsDto,
  StatsDto,
  UploadImageResponse,
  UserDto,
} from "@shared/api";
import { 
  staticSettings, 
  staticNews, 
  staticEvents, 
  staticGallery, 
  staticStats,
  addContactMessage 
} from "./staticData";

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

// Simule un délai réseau minimal
function delay<T>(value: T, ms = 50): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}

function jsonBody(value: unknown) {
  return JSON.stringify(value);
}

export const publicApi = {
  getSettings: () => delay<SiteSettingsDto>(staticSettings),
  getNews: () => delay<NewsDto[]>(staticNews),
  getEvents: () => delay<EventDto[]>(staticEvents),
  getGallery: () => delay<GalleryItemDto[]>(staticGallery),
  getPublicStats: () =>
    delay<Pick<StatsDto, "totalNews" | "totalEvents" | "totalGalleryItems" | "uniqueVisitors">>(staticStats),
  sendMessage: (input: Pick<ContactMessageDto, "name" | "email" | "phone" | "subject" | "message">) =>
    delay<ContactMessageDto>(addContactMessage(input as any)),
  trackVisit: (_input: { path: string; visitorId: string }) =>
    delay<void>(undefined),
};

// Stubs pour les APIs admin/auth (pas disponibles en mode statique)
const notAvailableError = () => {
  throw new ApiError("Cette fonctionnalité n'est pas disponible en mode statique", 503);
};

export const authApi = {
  login: () => Promise.reject(notAvailableError()),
  me: () => Promise.reject(notAvailableError()),
  logout: () => Promise.reject(notAvailableError()),
};

export const adminApi = {
  getStats: () => Promise.reject(notAvailableError()),
  uploadImage: () => Promise.reject(notAvailableError()),
  listNews: () => Promise.reject(notAvailableError()),
  createNews: () => Promise.reject(notAvailableError()),
  updateNews: () => Promise.reject(notAvailableError()),
  deleteNews: () => Promise.reject(notAvailableError()),
  listEvents: () => Promise.reject(notAvailableError()),
  createEvent: () => Promise.reject(notAvailableError()),
  updateEvent: () => Promise.reject(notAvailableError()),
  deleteEvent: () => Promise.reject(notAvailableError()),
  listGallery: () => Promise.reject(notAvailableError()),
  createGalleryItem: () => Promise.reject(notAvailableError()),
  updateGalleryItem: () => Promise.reject(notAvailableError()),
  deleteGalleryItem: () => Promise.reject(notAvailableError()),
  listMessages: () => Promise.reject(notAvailableError()),
  updateMessage: () => Promise.reject(notAvailableError()),
  deleteMessage: () => Promise.reject(notAvailableError()),
  getSettings: () => Promise.reject(notAvailableError()),
  updateSettings: () => Promise.reject(notAvailableError()),
  listUsers: () => Promise.reject(notAvailableError()),
  updateProfile: () => Promise.reject(notAvailableError()),
  createUser: () => Promise.reject(notAvailableError()),
  updateUser: () => Promise.reject(notAvailableError()),
  deleteUser: () => Promise.reject(notAvailableError()),
};

export function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return "Une erreur s'est produite.";
}
