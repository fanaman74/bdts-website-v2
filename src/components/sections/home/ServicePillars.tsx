"use client";
import { useLocale } from "next-intl";
import { Car, PiggyBank, Shield, Home, Plane, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: Car,
    label: "Mobilité",
    sub: "Voiture, moto, vélo",
    href: (locale: string) => `/${locale}/particuliers/mobilite`,
  },
  {
    icon: PiggyBank,
    label: "Épargne",
    sub: "Pension, investissement",
    href: (locale: string) => `/${locale}/particuliers/epargner`,
  },
  {
    icon: Shield,
    label: "Protection",
    sub: "Santé, famille",
    href: (locale: string) => `/${locale}/particuliers/famille`,
  },
  {
    icon: Home,
    label: "Bâtiment",
    sub: "Incendie, vol",
    href: (locale: string) => `/${locale}/particuliers/habitation`,
  },
  {
    icon: Plane,
    label: "Voyage",
    sub: "Assistance voyage",
    href: (locale: string) => `/${locale}/particuliers/famille/voyage`,
  },
  {
    icon: Building2,
    label: "Entreprise",
    sub: "Employés, locaux",
    href: (locale: string) => `/${locale}/professionnels/entreprise`,
  },
];

export function ServicePillars() {
  const locale = useLocale();

  return (
    <section id="expertise" className="bg-off-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.a
                key={pillar.label}
                href={pillar.href(locale)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex-shrink-0 snap-start flex flex-col items-center gap-3 bg-white rounded-2xl border border-border p-6 w-40 sm:w-44 hover:border-gold hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-gold-pale flex items-center justify-center group-hover:bg-gold transition-colors">
                  <Icon size={22} className="text-gold group-hover:text-navy-dark transition-colors" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-navy-dark text-sm">{pillar.label}</p>
                  <p className="text-mid-gray text-xs mt-0.5 leading-tight">{pillar.sub}</p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
