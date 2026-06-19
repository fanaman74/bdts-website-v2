"use client";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Façade d'un hôtel de maître bruxellois en lumière dorée"
        fill
        priority
        className="object-cover"
      />
      {/* Gradient overlay — stronger on left where text lives */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy-dark/65 to-navy-dark/20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-gold text-[10px] font-bold tracking-[0.2em] uppercase">
              {t("eyebrow")}
            </span>
            <span className="block w-8 h-px bg-gold" />
          </div>

          <h1 className="font-[family-name:var(--font-heading)] font-black text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-6">
            {t("headline")}
          </h1>

          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
            {t("subheading")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <motion.a
              href={`/${locale}/appointment`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-400 text-navy-dark font-bold text-sm rounded-full hover:bg-amber-500 transition-colors"
            >
              {t("cta_primary")} →
            </motion.a>
            <motion.a
              href="#expertise"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white font-semibold text-sm transition-all"
            >
              {t("cta_secondary")} →
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
