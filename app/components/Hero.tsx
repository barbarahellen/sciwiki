'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="bg-secondary py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Marketplace for Open
              <br />
              Science Projects
            </h1>
            <h3 className="text-xl text-primary/80 mb-4">
              Contribute with Open Source Project
            </h3>
            <p className="text-gray-700 mb-8 leading-relaxed">
              We will help people who are looking for open-source projects to work on and project creators who need skilled contributors to find each other and communicate
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/auth/login" className="bg-[#113946] text-white font-bold py-2 px-4 rounded">
                Login
              </Link>
              <Link href="/auth/cadastro" className="bg-[#222222] text-white font-bold py-2 px-4 rounded">
                Sign Up
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1"
          >
            <div className="relative w-full h-[400px] md:h-[500px]">
              <Image
                src="/img/imagem.svg"
                alt="Open Science Illustration"
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero