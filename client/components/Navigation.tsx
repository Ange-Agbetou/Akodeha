import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { publicApi } from "@/lib/api";
import { fallbackSettings } from "@/lib/defaults";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState(fallbackSettings);
  const location = useLocation();
  const dioceseGroup = settings.dioceseGroup.trim();

  useEffect(() => {
    publicApi.getSettings().then(setSettings).catch(() => undefined);
  }, []);

  const navItems = [
    { href: "/", label: "Accueil" },
    { href: "/history", label: "Historique" },
    { href: "/gallery", label: "Galerie" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="sticky top-0 z-50 border-b border-liturgy-gray-premium/20 bg-white/95 backdrop-blur-xl dark:border-liturgy-gold/10 dark:bg-liturgy-navy/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-24 items-center justify-between gap-6 py-3">
          <Link to="/" className="group flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl shadow-lg transition-shadow group-hover:shadow-xl overflow-hidden">
              <img 
                src="/uploads/logo1.png" 
                alt="Paroisse Akodéha" 
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden min-w-0 sm:block">
              {dioceseGroup && (
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-liturgy-gold">
                  {dioceseGroup}
                </div>
              )}
              <div className="truncate text-sm font-semibold text-liturgy-navy dark:text-liturgy-cream">
                {settings.dioceseName}
              </div>
              <div className="truncate text-xs text-liturgy-gray-premium dark:text-liturgy-cream/70">
                {settings.parishName}
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "text-liturgy-gold"
                    : "text-liturgy-navy hover:text-liturgy-gold dark:text-liturgy-cream dark:hover:text-liturgy-gold",
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-liturgy-gold to-orange-400" />
                )}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="rounded-lg p-2 transition-colors hover:bg-liturgy-navy/10 dark:hover:bg-liturgy-gold/10 md:hidden"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isOpen ? (
              <X className="h-6 w-6 text-liturgy-navy dark:text-liturgy-cream" />
            ) : (
              <Menu className="h-6 w-6 text-liturgy-navy dark:text-liturgy-cream" />
            )}
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-liturgy-gray-premium/20 pb-4 dark:border-liturgy-gold/10 md:hidden">
            <div className="mb-4 pt-4">
              {dioceseGroup && (
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-liturgy-gold">
                  {dioceseGroup}
                </div>
              )}
              <div className="text-sm font-semibold text-liturgy-navy dark:text-liturgy-cream">
                {settings.dioceseName}
              </div>
              <div className="text-xs text-liturgy-gray-premium dark:text-liturgy-cream/70">
                {settings.parishName}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-liturgy-gold/10 text-liturgy-gold dark:bg-liturgy-gold/20"
                      : "text-liturgy-navy hover:bg-liturgy-navy/5 dark:text-liturgy-cream dark:hover:bg-liturgy-gold/5",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
