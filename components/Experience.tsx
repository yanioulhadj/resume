'use client'

import { useLanguage } from '@/i18n/LanguageProvider'

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section className="resume-section" id="experience">
      <div className="resume-section-content">
        <h2 className="mb-5">
          <i className="fas fa-briefcase"></i> {t.experience.title}
        </h2>
        {t.experience.items.map((exp, index) => (
          <div
            key={index}
            className="d-flex flex-column flex-md-row justify-content-between mb-5"
          >
            <div className="flex-grow-1">
              <h3 className="mb-0">{exp.title}</h3>
              <div className="subheading mb-3">
                <span className="text-primary">{exp.contract}</span> · {exp.company}
              </div>
              <p>{exp.description}</p>
            </div>
            <div className="flex-shrink-0">
              <span className="text-primary">{exp.period}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
