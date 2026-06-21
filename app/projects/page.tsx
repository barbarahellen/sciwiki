'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Globe, Heart, Cpu, ExternalLink } from 'lucide-react'

const categories = [
  {
    id: 'environment',
    title: 'Environment',
    icon: Globe,
    href: '/projects/environment',
    description: 'Environmental and sustainability projects',
  },
  {
    id: 'health',
    title: 'Health',
    icon: Heart,
    href: '/projects/health',
    description: 'Healthcare and medical research',
  },
  {
    id: 'tech',
    title: 'Tech',
    icon: Cpu,
    href: '/projects/tech',
    description: 'Technology and innovation',
  },
]

const ProjectsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-primary text-center mb-8">Projects</h1>
        
        {/* Search Bar */}
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group block bg-primary text-white p-8 rounded-lg shadow-lg card-hover"
            >
              <div className="flex items-center justify-center mb-6">
                <category.icon className="h-16 w-16 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-3">{category.title}</h3>
              <p className="text-gray-300 text-center">{category.description}</p>
              <div className="mt-6 flex justify-center">
                <span className="inline-flex items-center text-secondary group-hover:underline">
                  Read more <ExternalLink className="ml-2 h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectsPage