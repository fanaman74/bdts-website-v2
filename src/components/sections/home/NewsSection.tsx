"use client";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { articles } from "@/components/sections/news/articles";
import Image from "next/image";

function formatDate(dateStr: string, locale: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale === "nl" ? "nl-BE" : locale === "en" ? "en-GB" : "fr-BE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function NewsSection() {
  const locale = useLocale() as "fr" | "en" | "nl";
  const t = useTranslations("home");
  const recent = [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section id="actualites" className="py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="font-[family-name:var(--font-heading)] font-black text-3xl sm:text-4xl text-navy-dark tracking-tight">
            {t("news.heading")}
          </h2>
          <a
            href={`/${locale}/news`}
            className="text-sm font-semibold text-gold hover:text-gold-dark transition-colors hidden sm:inline-flex items-center gap-1"
          >
            {t("news.read_all")}
          </a>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recent.map((article, i) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden border border-border hover:shadow-md transition-all duration-300 group"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title[locale]}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-gold uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-mid-gray text-xs">·</span>
                  <time className="text-xs text-mid-gray">
                    {formatDate(article.date, locale)}
                  </time>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] font-bold text-base text-navy-dark leading-snug mb-3 line-clamp-2">
                  {article.title[locale]}
                </h3>
                <p className="text-mid-gray text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt[locale]}
                </p>
                <a
                  href={`/${locale}/news`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-dark hover:text-gold transition-colors"
                >
                  {t("news.read_more")}
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile "tout lire" */}
        <div className="mt-8 sm:hidden text-center">
          <a href={`/${locale}/news`} className="text-sm font-semibold text-gold hover:text-gold-dark transition-colors">
            {t("news.read_all")}
          </a>
        </div>
      </div>
    </section>
  );
}
