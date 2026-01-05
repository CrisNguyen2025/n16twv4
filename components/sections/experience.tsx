"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/ui/section"
import { experience } from "@/lib/data"

import { useTranslations } from "next-intl"

export function Experience() {
  const t = useTranslations('Experience');

  return (
    <Section id="experience">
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
        <div className="mx-auto flex max-w-3xl flex-col gap-8">
          {experience.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative border-l-2 border-muted pl-8 pb-8 last:pb-0"
            >
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary" />
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold">{job.role}</h3>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="font-medium">{job.company}</span>
                  <span>•</span>
                  <span className="text-sm">{job.period}</span>
                </div>
                <p className="text-muted-foreground">{job.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
