"use client"

import { useLocale } from "next-intl"
import { usePathname, useRouter } from "@/i18n/routing"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"

export function LocaleSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const toggleLocale = () => {
    const nextLocale = locale === "en" ? "vi" : "en"
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggleLocale} className="font-bold">
      {locale.toUpperCase()}
      <span className="sr-only">Switch locale</span>
    </Button>
  )
}
