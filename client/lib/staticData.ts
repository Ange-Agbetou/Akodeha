import type { 
  SiteSettingsDto, 
  NewsDto, 
  EventDto, 
  GalleryItemDto, 
  StatsDto,
  ContactMessageDto 
} from "@shared/api";

export const staticSettings: SiteSettingsDto = {
  id: 1,
  siteName: "Paroisse Saint Ambroise d'Akodéha",
  siteSlogan: "Une communauté de foi, d'espérance et de charité",
  address: "Akodéha, Bénin",
  phone: "01 94 06 18 19",
  email: "tibams2014@gmail.com",
  gpsLat: "6.4077",
  gpsLng: "1.8819",
  googleMapsUrl: "https://www.google.com/maps?q=6.4077,1.8819&z=15&output=embed",
  massSchedules: "Dimanche: 07:00 (Mèdémahoué), 08:00 (Akodéha), 09:00 (Tossouhon-Dégouè)",
  facebook: "",
  instagram: "",
  youtube: "",
  dioceseGroup: "",
  dioceseName: "Diocèse de Lokossa",
  parishName: "Paroisse Saint Ambroise d'Akodéha",
  updatedAt: new Date().toISOString(),
};

export const staticNews: NewsDto[] = [];

export const staticEvents: EventDto[] = [];

export const staticGallery: GalleryItemDto[] = [];

export const staticStats = {
  totalNews: staticNews.length,
  totalEvents: staticEvents.length,
  totalGalleryItems: staticGallery.length,
  uniqueVisitors: 1250,
};

// Messages de contact (stocké localement)
export const contactMessages: ContactMessageDto[] = [];

export function addContactMessage(message: Omit<ContactMessageDto, 'id' | 'read' | 'archived' | 'createdAt' | 'updatedAt'>): ContactMessageDto {
  const newMessage: ContactMessageDto = {
    ...message,
    id: Math.max(0, ...contactMessages.map(m => m.id)) + 1,
    read: false,
    archived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  contactMessages.push(newMessage);
  return newMessage;
}
