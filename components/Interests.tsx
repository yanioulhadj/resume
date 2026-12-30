'use client'

import { useLanguage } from '@/i18n/LanguageProvider'
import type { Translations } from '@/i18n/translations'

const interests: { key: keyof Translations['interests']['items']; icon: string }[] = [
  { key: 'football', icon: 'fas fa-futbol' },
  { key: 'weightTraining', icon: 'fas fa-dumbbell' },
  { key: 'running', icon: 'fas fa-running' },
  { key: 'swimming', icon: 'fas fa-swimmer' },
  { key: 'techWatch', icon: 'fas fa-brain' },
  { key: 'manga', icon: 'fas fa-book' },
  { key: 'chess', icon: 'fas fa-chess' },
  { key: 'travel', icon: 'fas fa-globe' },
  { key: 'videoGames', icon: 'fas fa-gamepad' },
]

export default function Interests() {
  const { t } = useLanguage()

  return (
    <section className="resume-section" id="interests">
      <div className="resume-section-content">
        <h2 className="mb-5">
          <i className="fas fa-dice"></i> {t.interests.title}
        </h2>
        <ul className="fa-ul mb-0">
          {interests.map(({ key, icon }) => (
            <li key={key}>
              <span className="fa-li">
                <i className={icon}></i>
              </span>
              {t.interests.items[key]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
