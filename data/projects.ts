import type { Language } from '@/i18n/language'

export const GITHUB_URL = 'https://github.com/yanioulhadj'

export type Project = {
  name: string
  description: Record<Language, string>
  technologies: string[]
  repoUrl: string
  demoUrl?: string
}

// Ajouter / modifier les projets ici.
export const projects: Project[] = [
  {
    name: 'Poker Planning',
    description: {
      fr: "Application web de Poker Planning permettant aux équipes Agile d'estimer collaborativement la complexité des tâches lors des sprint plannings.",
      en: 'Planning Poker web app that lets Agile teams collaboratively estimate task complexity during sprint planning.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'NextAuth', 'Redis'],
    repoUrl: 'https://github.com/yanioulhadj/poker-planning',
    demoUrl: 'https://poker-planning-lac.vercel.app',
  },
  {
    name: 'Pomoflow',
    description: {
      fr: 'Application web pour travailler avec la méthode Pomodoro : minuteur focus / pauses, enchaînement automatique des sessions et liste de tâches.',
      en: 'Web app for working with the Pomodoro technique: focus / break timer, automatic session chaining and a task list.',
    },
    technologies: ['React', 'TypeScript'],
    repoUrl: 'https://github.com/yanioulhadj/pomoflow',
    demoUrl: 'https://pomoflow-blue.vercel.app',
  },
  {
    name: 'Resume',
    description: {
      fr: 'Ce CV en ligne, développé avec Next.js, React et TypeScript.',
      en: 'This online resume, built with Next.js, React and TypeScript.',
    },
    technologies: ['Next.js', 'React', 'TypeScript'],
    repoUrl: 'https://github.com/yanioulhadj/resume',
  },
]
