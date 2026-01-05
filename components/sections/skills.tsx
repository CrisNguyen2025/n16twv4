"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"
import { skills } from "@/lib/data"

import { useTranslations } from "next-intl"

export function Skills() {
  const t = useTranslations('Skills');

  return (
    <Section id="skills">
      <div className="flex flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            {t('description')}
          </p>
        </motion.div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center justify-center gap-2 rounded-lg border bg-card p-6 text-card-foreground shadow-sm transition-colors hover:bg-accent/50"
            >
              <span className="font-semibold">{skill.name}</span>
              <Badge variant="secondary">{skill.level}</Badge>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
