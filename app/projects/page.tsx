import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Projects from '@/components/Projects'

export const metadata: Metadata = {
  title: 'Projets - Yani OULHADJ',
  description: 'Projets personnels de Yani OULHADJ - Développeur Web et Mobile',
}

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <div className="container-fluid p-0">
        <Projects />
      </div>
    </>
  )
}
