import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Heart, Users, Image, Calendar, ArrowRight, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { publicApi } from "@/lib/api";
import { fallbackSettings } from "@/lib/defaults";
import type { EventDto, GalleryItemDto, NewsDto } from "@shared/api";

export default function Index() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const [settings, setSettings] = useState(fallbackSettings);
  const [recentNews, setRecentNews] = useState<NewsDto[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<EventDto[]>([]);
  const [galleryPreview, setGalleryPreview] = useState<GalleryItemDto[]>([]);
  const [publicStats, setPublicStats] = useState({
    totalNews: 0,
    totalEvents: 0,
    totalGalleryItems: 0,
    uniqueVisitors: 0,
  });
  const [dataError, setDataError] = useState("");

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      publicApi.getSettings(),
      publicApi.getNews(),
      publicApi.getEvents(),
      publicApi.getGallery(),
      publicApi.getPublicStats(),
    ])
      .then(([nextSettings, news, events, gallery, stats]) => {
        if (cancelled) return;
        setSettings(nextSettings);
        setRecentNews(news.slice(0, 3));
        setUpcomingEvents(events.slice(0, 3));
        setGalleryPreview(gallery.slice(0, 8));
        setPublicStats(stats);
      })
      .catch(() => {
        if (!cancelled) setDataError("Les données ne sont pas disponibles pour le moment.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const massSchedule = useMemo(
    () =>
      settings.massSchedules
        .split("\n")
        .map((line) => line.split(":").map((part) => part.trim()))
        .filter((parts) => parts.length >= 2)
        .map(([day, ...times]) => ({ day, time: times.join(": ") })),
    [settings.massSchedules],
  );

  const stats = [
    { icon: Heart, label: "Actualités", value: String(publicStats.totalNews) },
    { icon: Calendar, label: "Événements", value: String(publicStats.totalEvents) },
    { icon: Image, label: "Galerie", value: String(publicStats.totalGalleryItems) },
    { icon: Users, label: "Visiteurs", value: String(publicStats.uniqueVisitors) },
  ];
  const dioceseName = settings.dioceseName.trim();

  return (
    <div className="min-h-screen bg-white dark:bg-liturgy-navy flex flex-col">
      <Navigation />
      {dataError && (
        <div className="bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700 dark:bg-red-950/40 dark:text-red-200">
          {dataError}
        </div>
      )}

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.4) 100%), url('/uploads/3.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          {/* Subtle overlay */}
          <div className="absolute inset-0 backdrop-blur-xs bg-black/15" />
        </div>

        {/* Content */}
        <motion.div
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl font-light text-liturgy-cream mb-4"
          >
            Bienvenue sur notre site
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20"
          >
            <div className="w-2 h-2 bg-liturgy-gold rounded-full" />
            <span className="text-liturgy-cream text-sm font-medium">{settings.dioceseName}</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            {settings.parishName}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            {settings.siteSlogan}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-liturgy-gold to-orange-400 text-liturgy-navy rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Nous Contacter
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <a
              href="#events"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold border border-white/30 hover:bg-white/20 transition-all duration-300"
            >
              Découvrir les Événements
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-liturgy-cream/30 dark:from-liturgy-navy dark:to-liturgy-navy/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group text-center"
                >
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-liturgy-gold/20 to-orange-400/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-liturgy-gold dark:text-liturgy-gold" />
                    </div>
                  </div>
                  <div className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-liturgy-gray-premium dark:text-liturgy-cream/70">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Mass Schedule Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-liturgy-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-4">
              Horaires des Messes
            </h2>
            <p className="text-liturgy-gray-premium dark:text-liturgy-cream/70 text-lg max-w-2xl mx-auto">
              Rejoignez-nous pour célébrer ensemble
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {massSchedule.map((schedule, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gradient-to-br from-liturgy-cream to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy border border-liturgy-gold/20 dark:border-liturgy-gold/30 rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-center">
                  <Clock className="w-8 h-8 text-liturgy-gold mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-liturgy-navy dark:text-white mb-2">
                    {schedule.day}
                  </h3>
                  <p className="text-liturgy-gray-premium dark:text-liturgy-cream/70 font-medium">
                    {schedule.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section id="events" className="py-16 sm:py-24 bg-gradient-to-b from-liturgy-cream/50 to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-4">
              Événements à Venir
            </h2>
            <p className="text-liturgy-gray-premium dark:text-liturgy-cream/70 text-lg">
              Découvrez nos activités et célébrations
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event) => (
                <motion.div
                  key={event.id}
                  variants={itemVariants}
                  className="group overflow-hidden rounded-2xl border border-liturgy-gold/20 bg-white transition-shadow hover:shadow-xl dark:border-liturgy-gold/30 dark:bg-liturgy-navy/50"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-3 text-xl font-bold text-liturgy-navy dark:text-white">
                      {event.title}
                    </h3>
                    <p className="mb-4 text-sm text-liturgy-gray-premium dark:text-liturgy-cream/70">
                      {event.description}
                    </p>
                    <div className="space-y-2 text-sm text-liturgy-gray-premium dark:text-liturgy-cream/70">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-liturgy-gold" />
                        {new Date(event.eventDate).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })} à {event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-liturgy-gold" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-liturgy-gold/30 p-10 text-center text-liturgy-gray-premium dark:text-liturgy-cream/70">
                Aucun événement n'est actuellement visible sur le site public.
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Recent News Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-liturgy-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-4">
              Actualités
            </h2>
            <p className="text-liturgy-gray-premium dark:text-liturgy-cream/70 text-lg">
              Les dernières nouvelles de notre communauté
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {recentNews.length > 0 ? (
              recentNews.map((news) => (
                <motion.div
                  key={news.id}
                  variants={itemVariants}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-liturgy-gold/20 bg-white transition-shadow hover:shadow-xl dark:border-liturgy-gold/30 dark:bg-liturgy-navy/50"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <p className="mb-2 text-xs font-semibold text-liturgy-gold">
                      {new Date(news.publishStart).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })}
                    </p>
                    <h3 className="mb-3 line-clamp-2 text-xl font-bold text-liturgy-navy dark:text-white">
                      {news.title}
                    </h3>
                    <p className="mb-4 line-clamp-3 text-liturgy-gray-premium dark:text-liturgy-cream/70">
                      {news.summary}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-semibold text-liturgy-gold transition-all group-hover:gap-3">
                      Lire plus <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-liturgy-gold/30 p-10 text-center text-liturgy-gray-premium dark:text-liturgy-cream/70">
                Aucune actualité publiée n'est visible sur le site public.
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-liturgy-cream/50 to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-2">
                Galerie Photos
              </h2>
              <p className="text-liturgy-gray-premium dark:text-liturgy-cream/70 text-lg">
                Moments précieux de notre paroisse
              </p>
            </div>
            <Link
              to="/gallery"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3 bg-liturgy-gold text-liturgy-navy rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Voir la Galerie <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
          >
            {galleryPreview.map((image) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                className="relative h-48 rounded-xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
              </motion.div>
            ))}
          </motion.div>
          {galleryPreview.length === 0 && (
            <div className="mb-6 rounded-2xl border border-dashed border-liturgy-gold/30 p-10 text-center text-liturgy-gray-premium dark:text-liturgy-cream/70">
              Aucune photo publiée n'est disponible pour le moment.
            </div>
          )}

          <div className="flex sm:hidden justify-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 bg-liturgy-gold text-liturgy-navy rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Voir la Galerie <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-liturgy-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-6">
              Rejoignez Notre Communauté
            </h2>
            <p className="text-lg text-liturgy-gray-premium dark:text-liturgy-cream/70 mb-8 max-w-2xl mx-auto">
              Que vous soyez nouveau dans notre paroisse ou un fidèle de longue date, nous vous accueillons à bras ouverts pour vivre ensemble notre foi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-liturgy-gold to-orange-400 text-liturgy-navy rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Nous Contacter
              </Link>
              <Link
                to="/history"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-liturgy-gold text-liturgy-gold rounded-xl font-semibold hover:bg-liturgy-gold/5 transition-all"
              >
                Notre Histoire
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
