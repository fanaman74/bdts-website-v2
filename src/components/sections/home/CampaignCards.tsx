"use client";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

export function CampaignCards() {
  const locale = useLocale();
  const t = useTranslations("home");

  const cards = [
    {
      badge: t("campaigns.summer_badge"),
      heading: t("campaigns.summer_heading"),
      body: t("campaigns.summer_body"),
      cta: t("campaigns.summer_cta"),
      href: `/${locale}/particuliers/famille/voyage`,
      image: "https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: t("campaigns.invest_badge"),
      heading: t("campaigns.invest_heading"),
      body: t("campaigns.invest_body"),
      cta: t("campaigns.invest_cta"),
      href: `/${locale}/particuliers/epargner`,
      image: "https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: t("campaigns.business_badge"),
      heading: t("campaigns.business_heading"),
      body: t("campaigns.business_body"),
      cta: t("campaigns.business_cta"),
      href: `/${locale}/professionnels/entreprise`,
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: t("campaigns.heritage_badge"),
      heading: t("campaigns.heritage_heading"),
      body: t("campaigns.heritage_body"),
      cta: t("campaigns.heritage_cta"),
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
