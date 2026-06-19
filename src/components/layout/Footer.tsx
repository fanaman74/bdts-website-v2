"use client";

import { useTranslations, useLocale } from "next-intl";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const liens = [
    { label: tNav("about"), href: `/${locale}/about` },
    { label: "Process", href: `/${locale}/process` },
    { label: tNav("documents"), href: `/${locale}/documents` },
    { label: tNav("news"), href: `/${locale}/news` },
    { label: tNav("jobs"), href: `/${locale}/jobs` },
    { label: tNav("client_portal"), href: `/${locale}/client-portal` },
  ];

  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/images/logo.png" alt="BDTS" width={44} height={44} className="w-11 h-11 object-contain" />
              <span className="font-[family-name:var(--font-heading)] font-bold text-2xl text-gold">BDTS</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">{t("tagline")}</p>
            <p className="text-white/40 text-xs">AG Insurance Partner</p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gold mb-5 text-sm uppercase tracking-widest">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin size={15} className="mt-0.5 text-gold flex-shrink-0" />
                {t("address")}
              </li>
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <Clock size={15} className="mt-0.5 text-gold flex-shrink-0" />
                {t("hours")}
              </li>
              <li>
                <a href="tel:024631925" className="flex items-center gap-2 text-white/60 hover:text-gold text-sm transition-colors">
                  <Phone size={15} className="text-gold" />
                  02 463 19 25
                </a>
              </li>
              <li>
                <a href="mailto:info@bdts.be" className="flex items-center gap-2 text-white/60 hover:text-gold text-sm transition-colors">
                  <Mail size={15} className="text-gold" />
                  info@bdts.be
                </a>
              </li>
            </ul>
          </div>

          {/* Liens */}
          <div>
            <h3 className="font-semibold text-gold mb-5 text-sm uppercase tracking-widest">Liens</h3>
            <ul className="space-y-2">
              {liens.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/60 hover:text-gold text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
            {[
              { label: t("legal_client_protection"), href: `/${locale}/protection-du-client` },
              { label: t("legal_privacy"), href: `/${locale}/politique-de-confidentialite` },
              { label: t("legal_terms"), href: `/${locale}/conditions-generales-dutilisation` },
              { label: t("legal_cookies"), href: `/${locale}/politique-en-matiere-de-cookies` },
              { label: t("legal_sustainability"), href: `/${locale}/politique-en-matiere-de-durabilite` },
            ].map((link) => (
              <a key={link.href} href={link.href} className="text-white/40 hover:text-white/70 text-xs transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">© {new Date().getFullYear()} BDTS — BDT Sironval. {t("rights")}.</p>
            <p className="text-white/30 text-xs">Laeken, Brussels | FSMA regulated</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
