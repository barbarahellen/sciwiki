'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="relative w-full h-[300px] md:h-[400px]">
              <Image
                src="/img/img-about.svg"
                alt="About SciWiki"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-3xl font-bold text-primary mb-6">About the project</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our mission is to catalyze change through collaboration. We believe that the best solutions emerge when minds come together, share knowledge and work together. By creating a space dedicated to open source projects, we want to empower individuals to contribute their talent to meaningful causes, positively impacting the world.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About