"use client";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

export function CampaignCards() {
  const locale = useLocale();

  const cards = [
    {
      badge: "Campagne Été",
      heading: "Sérénité en déplacement : votre été sans compromis",
      body: "Les valises bouclées ? Comptez sur nous pour vos aventures estivales. Découvrez nos extensions de garantie voyage.",
      cta: "Explorer le pack voyage",
      href: `/${locale}/particuliers/famille/voyage`,
      image: "https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: "Investissement",
      heading: "AG Invest+ : réveillez votre épargne",
      body: "Un placement à échéance ou un montant à investir ? L'assurance-vie branche 21 qui combine stabilité et rendement.",
      cta: "En savoir plus",
      href: `/${locale}/particuliers/epargner`,
      image: "https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: "Entreprises",
      heading: "Regrouper vos assurances pros chez AG",
      body: "Avec Modulis, centralisez tout dans un seul dossier et profitez d'avantages exclusifs réservés aux PME belges.",
      cta: "Consulter l'offre",
      href: `/${locale}/professionnels/entreprise`,
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: "Patrimoine",
      heading: "Assurer le futur de vos proches",
      body: "Solutions prévoyance et succession adaptées à la législation belge actuelle.",
      cta: "Prendre rendez-vous",
      href: `/${locale}/appointment`,
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.badge}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.heading}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-amber-400 text-navy-dark text-xs font-bold rounded-full">
                  {card.badge}
                </span>
              </div>
              {/* Body */}
              <div className="p-7">
                <h3 className="font-[family-name:var(--font-heading)] font-bold text-lg text-navy-dark leading-snug mb-3">
                  {card.heading}
                </h3>
                <p className="text-mid-gray text-sm leading-relaxed mb-5">
                  {card.body}
                </p>
                <a
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-dark hover:text-gold transition-colors"
                >
                  {card.cta} →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
