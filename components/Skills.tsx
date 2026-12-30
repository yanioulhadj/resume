'use client'

import { useLanguage } from '@/i18n/LanguageProvider'

const renderList = (items: string[]) => (
  <ul className="fa-ul mb-0">
    {items.map((item) => (
      <li key={item}>
        <span className="fa-li">
          <i className="fas fa-check"></i>
        </span>
        {item}
      </li>
    ))}
  </ul>
)

export default function Skills() {
  const { t } = useLanguage()
  const skills = t.skills

  return (
    <section className="resume-section" id="skills">
      <div className="resume-section-content">
        <h2 className="mb-5">
          <i className="fas fa-laptop"></i> {skills.title}
        </h2>
        <div className="subheading mb-3">{skills.programmingTitle}</div>
        {renderList(skills.programming)}
        <div className="subheading mb-3">{skills.databasesTitle}</div>
        {renderList(skills.databases)}
        <div className="subheading mb-3">{skills.operatingSystemsTitle}</div>
        {renderList(skills.operatingSystems)}
        <div className="subheading mb-3">{skills.softwareTitle}</div>
        {renderList(skills.software)}
        <div className="subheading mb-3">{skills.methodologiesTitle}</div>
        {renderList(skills.methodologies)}
        <div className="subheading mb-3">{skills.languagesTitle}</div>
        {renderList(skills.languages)}
      </div>
    </section>
  )
}
