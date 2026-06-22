import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-liturgy-navy">
      <Navigation />
      
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-2xl"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-9xl font-bold text-liturgy-gold dark:text-liturgy-gold mb-4">404</h1>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-4">
              Page non trouvée
            </h2>
            <p className="text-xl text-liturgy-gray-premium dark:text-liturgy-cream/75">
              Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
              Vous avez tenté d'accéder à : <span className="font-mono text-sm text-liturgy-gold">{location.pathname}</span>
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-3 bg-liturgy-gold text-liturgy-navy dark:bg-liturgy-gold dark:text-black font-semibold rounded-lg hover:bg-liturgy-gold/90 transition-colors"
            >
              <Home size={20} />
              Retour à l'accueil
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-liturgy-gold text-liturgy-gold hover:bg-liturgy-gold/10 dark:hover:bg-liturgy-gold/20 font-semibold rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
              Page précédente
            </button>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
