'use client'

import Link from 'next/link'
import { GITHUB_URL } from '@/data/projects'
import { useLanguage } from '@/i18n/LanguageProvider'

export default function About() {
  const { t } = useLanguage()

  return (
    <section className="resume-section" id="about">
      <div className="resume-section-content">
        <h1 className="mb-0">
          Yani
          <span className="text-primary">OULHADJ</span>
        </h1>
        <h3 className="mb-0">{t.about.role}</h3>
        <div className="subheading mb-5">
          06 58 93 13 04 ·
          <a href="mailto:yani.o@hotmail.fr">yani.o@hotmail.fr</a>
        </div>
        <div className="social-icons">
          <a
            className="social-icon"
            href="https://www.linkedin.com/in/yani-oulhadj-371342116/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a
            className="social-icon"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>
        </div>
        <Link className="btn btn-primary btn-lg mt-5" href="/projects">
          <i className="fas fa-code mr-2"></i>
          {t.about.projectsLink}
        </Link>
      </div>
    </section>
  );
}
