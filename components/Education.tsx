'use client'

import { useLanguage } from '@/i18n/LanguageProvider'

export default function Education() {
  const { t } = useLanguage()

  return (
    <section className="resume-section" id="education">
      <div className="resume-section-content">
        <h2 className="mb-5">
          <i className="fas fa-graduation-cap"></i> {t.education.title}
        </h2>
        {t.education.items.map((edu, index) => (
          <div
            key={index}
            className="d-flex flex-column flex-md-row justify-content-between mb-5"
          >
            <div className="flex-grow-1">
              <h3 className="mb-0">{edu.title}</h3>
              <div className="subheading mb-3">{edu.level}</div>
              <div>{edu.description}</div>
            </div>
            <div className="flex-shrink-0">
              <span className="text-primary">{edu.period}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
