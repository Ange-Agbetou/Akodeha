import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { publicApi } from "@/lib/api";
import { fallbackSettings } from "@/lib/defaults";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [settings, setSettings] = useState(fallbackSettings);

  useEffect(() => {
    publicApi.getSettings().then(setSettings).catch(() => undefined);
  }, []);

  const socialLinks = [
    { label: "Facebook", href: settings.facebook, icon: Facebook },
    { label: "Instagram", href: settings.instagram, icon: Instagram },
    { label: "YouTube", href: settings.youtube, icon: Youtube },
  ];

  return (
    <footer className="bg-liturgy-navy text-liturgy-cream dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-liturgy-gold/20 py-12 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src="/uploads/logo1.png" 
                  alt="Paroisse Akodéha" 
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold">{settings.parishName}</h3>
                <p className="text-xs uppercase tracking-[0.22em] text-liturgy-gold">{settings.dioceseName}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-liturgy-cream/70">{settings.siteSlogan}</p>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-liturgy-gold">Navigation</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Accueil" },
                { href: "/history", label: "Historique" },
                { href: "/gallery", label: "Galerie" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-liturgy-cream/70 transition-colors hover:text-liturgy-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-liturgy-gold">Nous Contacter</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-liturgy-gold" />
                <span className="text-sm text-liturgy-cream/70">{settings.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-liturgy-gold" />
                <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="text-sm text-liturgy-cream/70 transition-colors hover:text-liturgy-gold">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-liturgy-gold" />
                <a href={`mailto:${settings.email}`} className="text-sm text-liturgy-cream/70 transition-colors hover:text-liturgy-gold">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-liturgy-gold">Nous Suivre</h4>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-liturgy-gold/10 text-liturgy-gold transition-colors hover:bg-liturgy-gold/20"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ) : (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toast.info(`${label} n'est pas encore configuré. Utilisez la page Contact en attendant.`)}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-liturgy-gold/10 text-liturgy-gold transition-colors hover:bg-liturgy-gold/20"
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-liturgy-cream/60 sm:flex-row">
          <p>&copy; {currentYear} {settings.siteName}. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy" className="transition-colors hover:text-liturgy-gold">
              Politique de confidentialité
            </Link>
            <Link to="/terms" className="transition-colors hover:text-liturgy-gold">
              Conditions d'utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
