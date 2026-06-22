import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

export default function Privacy() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-liturgy-navy">
      <Navigation />
      <main className="flex-1">
        <section className="bg-liturgy-navy py-16 text-white dark:bg-black">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold sm:text-5xl">Politique de confidentialité</h1>
            <p className="mt-4 text-white/75">
              Cette page décrit les données nécessaires au fonctionnement du site paroissial.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-liturgy-navy dark:text-liturgy-cream sm:px-6 lg:px-8">
          <div>
            <h2 className="mb-3 text-2xl font-bold">Données collectées</h2>
            <p className="leading-relaxed text-liturgy-gray-premium dark:text-liturgy-cream/75">
              Le formulaire de contact enregistre les informations que vous envoyez volontairement :
              nom, email, téléphone, sujet et message. Le site enregistre aussi des visites anonymes
              afin de produire des statistiques de fréquentation.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-bold">Utilisation</h2>
            <p className="leading-relaxed text-liturgy-gray-premium dark:text-liturgy-cream/75">
              Ces données servent uniquement à répondre aux demandes, administrer les contenus du
              site et suivre son bon fonctionnement.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-bold">Administration</h2>
            <p className="leading-relaxed text-liturgy-gray-premium dark:text-liturgy-cream/75">
              Les comptes administrateurs sont protégés par authentification et les sessions sont
              stockées dans un cookie HTTP-only.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
