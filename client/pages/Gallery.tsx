import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getErrorMessage, publicApi } from "@/lib/api";
import type { GalleryItemDto } from "@shared/api";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Gallery() {
  const [galleryData, setGalleryData] = useState<GalleryItemDto[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    publicApi
      .getGallery()
      .then((items) => {
        setGalleryData(items);
        setError("");
      })
      .catch((apiError) => setError(getErrorMessage(apiError)))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["Tous", ...Array.from(new Set(galleryData.map((image) => image.category))).sort()],
    [galleryData],
  );

  const filteredImages = galleryData.filter((image) => {
    const matchesCategory = selectedCategory === "Tous" || image.category === selectedCategory;
    const matchesSearch = image.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         image.album.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-liturgy-navy flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative w-full py-20 bg-gradient-to-b from-liturgy-navy to-liturgy-navy/80 dark:from-black dark:to-liturgy-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-4">
              Notre <span className="text-liturgy-gold">Galerie</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Explorez les moments précieux de notre communauté à travers les images
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="mb-8 flex justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-liturgy-gold border-t-transparent" />
            </div>
          )}
          {error && (
            <div className="mb-8 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {error}
            </div>
          )}
          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-liturgy-gray-premium" />
                <input
                  type="text"
                  placeholder="Rechercher dans la galerie..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white dark:bg-liturgy-navy/50 border border-liturgy-gold/20 dark:border-liturgy-gold/30 rounded-xl text-liturgy-navy dark:text-white placeholder-liturgy-gray-premium dark:placeholder-liturgy-cream/50 focus:outline-none focus:ring-2 focus:ring-liturgy-gold"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-liturgy-gold to-orange-400 text-liturgy-navy shadow-lg"
                      : "bg-liturgy-cream dark:bg-liturgy-navy/50 text-liturgy-navy dark:text-liturgy-cream border border-liturgy-gold/20 dark:border-liturgy-gold/30 hover:border-liturgy-gold dark:hover:border-liturgy-gold"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Gallery Grid - Masonry */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 mb-12"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                onClick={() => openLightbox(index)}
                className="group relative overflow-hidden rounded-2xl cursor-pointer break-inside-avoid bg-gradient-to-br from-liturgy-cream to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy border border-liturgy-gold/20 dark:border-liturgy-gold/30"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Info Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black via-black/50 to-transparent">
                  <h3 className="text-white font-bold text-lg mb-2">{image.title}</h3>
                  <p className="text-white/80 text-sm mb-3">{image.album}</p>
                  <span className="inline-block w-fit px-3 py-1 bg-liturgy-gold text-liturgy-navy rounded-full text-xs font-semibold">
                    {image.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No Results */}
          {filteredImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-lg text-liturgy-gray-premium dark:text-liturgy-cream/70 mb-4">
                Aucune image ne correspond à votre recherche
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("Tous");
                }}
                className="px-6 py-2 bg-liturgy-gold text-liturgy-navy rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          )}

          {/* Stats */}
          {filteredImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-liturgy-gray-premium dark:text-liturgy-cream/70"
            >
              <p>{filteredImages.length} image{filteredImages.length > 1 ? "s" : ""} affichée{filteredImages.length > 1 ? "s" : ""}</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 sm:top-4 sm:right-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image */}
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <motion.img
                key={filteredImages[currentImageIndex]?.id}
                src={filteredImages[currentImageIndex]?.image}
                alt={filteredImages[currentImageIndex]?.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image Info */}
            <div className="mt-6 text-white text-center">
              <h3 className="text-2xl font-bold mb-2">
                {filteredImages[currentImageIndex]?.title}
              </h3>
              <p className="text-white/70 mb-4">
                {filteredImages[currentImageIndex]?.album} • {filteredImages[currentImageIndex]?.category}
              </p>
              <p className="text-white/60 text-sm">
                {currentImageIndex + 1} / {filteredImages.length}
              </p>
            </div>

            {/* Navigation */}
            {filteredImages.length > 1 && (
              <div className="mt-6 flex justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevImage}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextImage}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
