'use client'

import { motion } from 'framer-motion'
import { Share2, Users, Laptop } from 'lucide-react'

const services = [
  {
    icon: Share2,
    title: 'Open Source',
    description: 'Knowledge is shared freely. Every contribution makes a difference. If you\'re a developer, designer, scientist, or an enthusiastic, there\'s a place for you here',
  },
  {
    icon: Users,
    title: 'Networking',
    description: 'When participating in open source projects, you have the chance to connect with experienced professionals and experts in different areas.',
  },
  {
    icon: Laptop,
    title: 'Develop',
    description: 'Welcome to the epicenter of innovation. We embrace the mission of open source development and invite you to join us on this exciting journey.',
  },
]

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-primary text-white p-8 rounded-lg shadow-lg card-hover"
            >
              <div className="h-16 w-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6">
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services