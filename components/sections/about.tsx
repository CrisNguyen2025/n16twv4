"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/ui/section"

import { useTranslations } from "next-intl"

export function About() {
  const t = useTranslations('About');

  return (
    <Section id="about" className="bg-muted/50">
      <div className="grid gap-12 md:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative aspect-square overflow-hidden rounded-xl bg-muted"
        >
            {/* Placeholder for profile image */}
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                {t('profileImage')}
            </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {t('title')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('description1')}
          </p>
          <p className="text-muted-foreground text-lg">
            {t('description2')}
          </p>
        </motion.div>
      </div>
    </Section>
  )
}
