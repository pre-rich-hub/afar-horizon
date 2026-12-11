import {useToursCopy} from '../data/localized'
import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/common/Reveal'
import { Check, X } from 'lucide-react'
import type { Tour } from '../types/tour.types'
import Image from 'next/image'

export function TourInclusions({ t: baset }: { t: Tour }) {
  const t = useToursCopy('tour.tours', baset)

  const tr = useTranslations('UI.tours.TourInclusions')

  return (
    <section className="shell grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Reveal>
          <p className="eyebrow mb-6 text-primary">
            {tr('whatIsIncluded')}</p>
          <ul className="space-y-4">
            {t.includes.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-pretty leading-relaxed text-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          {t.crewPhoto && (
            <Image src={t.crewPhoto.src} alt={t.crewPhoto.alt} width={2560} height={1920}
              sizes="(min-width: 1024px) 50vw, 100vw" className="mt-8 h-auto w-full" />
          )}
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow mb-6 text-muted-foreground">
            {tr('notIncluded')}</p>
          <ul className="space-y-4">
            {t.excludes.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground">
                  <X className="h-3 w-3" />
                </span>
                <span className="text-pretty leading-relaxed text-muted-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
  )
}
