import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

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

export default function History() {
  const values = [
    {
      title: "Foi",
      description: "Une confiance inébranlable en Dieu et en ses enseignements éternels",
      icon: "✨",
    },
    {
      title: "Charité",
      description: "L'amour du prochain guidant chacune de nos actions communautaires",
      icon: "❤️",
    },
    {
      title: "Espérance",
      description: "L'assurance d'un avenir lumineux dans le service divin",
      icon: "🕊️",
    },
    {
      title: "Solidarité",
      description: "L'entraide et le soutien mutuel au sein de notre famille paroissiale",
      icon: "🤝",
    },
  ];

  const timeline = [
    {
      year: "1952",
      title: "Fondation de la Paroisse",
      description: "Érection canonique de la Paroisse Saint Ambroise d'Akodéha",
    },
    {
      year: "1968",
      title: "Construction de l'Église",
      description: "Achèvement de la construction de la basilique principale",
    },
    {
      year: "1995",
      title: "Rénovation Majeure",
      description: "Restauration complète et modernisation des installations",
    },
    {
      year: "2015",
      title: "70 Ans de Service",
      description: "Célébration majeure du jubilé de platine de la paroisse",
    },
    {
      year: "2024",
      title: "Ère Numérique",
      description: "Lancement de la plateforme web pour mieux servir la communauté",
    },
  ];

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
              Notre <span className="text-liturgy-gold">Historique</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Découvrez l'histoire riche et spirituelle de la Paroisse Saint Ambroise
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* History Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-24"
          >
            <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-8">
              L'Histoire de Notre Paroisse
            </motion.h2>
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-liturgy-cream to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy border border-liturgy-gold/20 dark:border-liturgy-gold/30 rounded-2xl p-8 sm:p-12">
              <p className="text-lg text-liturgy-gray-premium dark:text-liturgy-cream/70 leading-relaxed mb-6">
                La Paroisse Sainte Ambroise d'Akodéha est l'une des plus anciennes communautés catholiques du Bénin. Depuis sa fondation en 1952, elle a servi de phare spirituel pour des générations de fidèles, incarnant les valeurs de foi, d'amour et de service communautaire.
              </p>
              <p className="text-lg text-liturgy-gray-premium dark:text-liturgy-cream/70 leading-relaxed mb-6">
                Placée sous la protection de Saint Ambroise, la paroisse s'est toujours engagée à accompagner ses membres dans leur cheminement spirituel, tout en étant un centre d'action sociale active et d'engagement envers les plus démunis.
              </p>
              <p className="text-lg text-liturgy-gray-premium dark:text-liturgy-cream/70 leading-relaxed">
                Aujourd'hui, avec une communauté de plus de 2 500 fidèles, nous continuons cette belle tradition en adaptant notre mission aux défis contemporains, en embrassant la technologie pour mieux servir nos fidèles.
              </p>
            </motion.div>
          </motion.div>

          {/* Saint Ambrose Biography */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 mb-24 items-center"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-8">
                Saint Ambroise
              </h2>
              <div className="space-y-6 text-liturgy-gray-premium dark:text-liturgy-cream/70">
                <p className="text-lg leading-relaxed">
                  Saint Ambroise (340-397) est l'une des figures les plus éminentes de l'Église primitive. Père et Docteur de l'Église, il est connu pour son éloquence, sa sagesse et son engagement inébranlable envers la défense de la foi.
                </p>
                <p className="text-lg leading-relaxed">
                  Évêque de Milan, Ambroise s'est distingué par ses réformes liturgiques, sa lutte contre l'hérésie arienne et son soutien aux pauvres. Son influence sur Saint Augustin est bien documentée et a marqué l'histoire chrétienne.
                </p>
                <p className="text-lg leading-relaxed">
                  Son héritage d'intégrité, de courage et de charité continue d'inspirer les fidèles du monde entier, y compris notre paroisse qui porte fièrement son nom.
                </p>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="/uploads/2.jpeg" 
                alt="Saint Ambroise" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </motion.div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-24"
          >
            <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-12 text-center">
              Chronologie Majeure
            </motion.h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-liturgy-gold to-orange-400" />

              <motion.div variants={containerVariants} className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`relative md:flex ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-8">
                      <div className="w-6 h-6 bg-liturgy-gold rounded-full border-4 border-white dark:border-liturgy-navy" />
                    </div>

                    {/* Content */}
                    <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                      <div className="bg-gradient-to-br from-liturgy-cream to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy border border-liturgy-gold/20 dark:border-liturgy-gold/30 rounded-2xl p-6 sm:p-8">
                        <div className="inline-block bg-liturgy-gold text-liturgy-navy font-bold px-4 py-2 rounded-lg mb-4">
                          {item.year}
                        </div>
                        <h3 className="text-2xl font-bold text-liturgy-navy dark:text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-liturgy-gray-premium dark:text-liturgy-cream/70">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Mission & Vision */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 mb-24"
          >
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-liturgy-gold/10 to-orange-400/10 border border-liturgy-gold/30 rounded-2xl p-8 sm:p-12"
            >
              <h3 className="text-3xl font-bold text-liturgy-navy dark:text-white mb-6">
                Notre Mission
              </h3>
              <p className="text-lg text-liturgy-gray-premium dark:text-liturgy-cream/70 leading-relaxed">
                Servir Dieu et notre communauté en proclamant l'Évangile, en célébrant les sacrements avec révérence, et en accompagnant chaque fidèle dans son cheminement spirituel. Nous nous engageons à être une présence active et bienveillante, incarnant l'amour du Christ dans chacune de nos actions.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-liturgy-cream to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy border border-liturgy-gold/20 dark:border-liturgy-gold/30 rounded-2xl p-8 sm:p-12"
            >
              <h3 className="text-3xl font-bold text-liturgy-navy dark:text-white mb-6">
                Notre Vision
              </h3>
              <p className="text-lg text-liturgy-gray-premium dark:text-liturgy-cream/70 leading-relaxed">
                Être un modèle de communauté chrétienne vivante, rayonnant l'espoir et la charité. Une paroisse où chacun se sent accueilli, où la foi grandit, où l'engagement envers la justice et la paix est constant, et où nous travaillons ensemble à construire le Royaume de Dieu sur terre.
              </p>
            </motion.div>
          </motion.div>

          {/* Values */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-bold text-liturgy-navy dark:text-white mb-12 text-center">
              Nos Valeurs Fondamentales
            </motion.h2>
            <motion.div variants={containerVariants} className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-gradient-to-br from-liturgy-cream to-white dark:from-liturgy-navy/50 dark:to-liturgy-navy border border-liturgy-gold/20 dark:border-liturgy-gold/30 rounded-2xl p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="text-2xl font-bold text-liturgy-navy dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-liturgy-gray-premium dark:text-liturgy-cream/70">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
