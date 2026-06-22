import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

export default function Terms() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-liturgy-navy">
      <Navigation />
      <main className="flex-1">
        <section className="bg-liturgy-navy py-16 text-white dark:bg-black">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold sm:text-5xl">Conditions d'utilisation</h1>
            <p className="mt-4 text-white/75">
              Ces conditions encadrent l'utilisation du site paroissial et de son espace administrateur.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-liturgy-navy dark:text-liturgy-cream sm:px-6 lg:px-8">
          <div>
            <h2 className="mb-3 text-2xl font-bold">Accès au site</h2>
            <p className="leading-relaxed text-liturgy-gray-premium dark:text-liturgy-cream/75">
              Les pages publiques sont accessibles librement. Les fonctions d'administration sont
              réservées aux personnes autorisées par la paroisse.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-bold">Contenus</h2>
            <p className="leading-relaxed text-liturgy-gray-premium dark:text-liturgy-cream/75">
              Les actualités, événements, images et paramètres affichés sont gérés depuis l'espace
              administrateur et enregistrés dans la base de données du site.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-bold">Contact</h2>
            <p className="leading-relaxed text-liturgy-gray-premium dark:text-liturgy-cream/75">
              Les messages envoyés via le formulaire doivent rester liés aux activités de la paroisse
              et contenir des informations exactes.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
