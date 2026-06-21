'use client'

import { ArrowLeft, ExternalLink, Heart } from 'lucide-react'
import Link from 'next/link'

const projects = [
  {
    id: 1,
    title: 'Monarch Health',
    description: 'Monarch Health is a citizen science project in which volunteers sample wild monarch butterflies to help track the spread of a protozoan parasite across North America.',
    link: 'https://monarchparasites.org',
  },
  {
    id: 2,
    title: 'FluWatch - Become a FluWatcher',
    description: 'Traditional ways of tracking diseases require a person to see a doctor and get tested. The FluWatchers program captures information on these individuals to get a better sense of illness levels in the community.',
    link: 'https://www.canada.ca/en/public-health/services/diseases/flu-influenza/fluwatcher.php',
  },
]

const HealthPage = () => {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Projects
        </Link>

        <h1 className="text-4xl font-bold text-primary mb-8">Health Projects</h1>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold text-primary mb-3">{project.title}</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center btn-primary"
                  >
                    Read more <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                  <button className="inline-flex items-center btn-secondary">
                    <Heart className="mr-2 h-4 w-4" />
                    Register interest
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HealthPage