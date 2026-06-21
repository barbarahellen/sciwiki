import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-[#113946] text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Link
          href="https://www.spaceappschallenge.org/2023/challenges/a-marketplace-for-open-science-projects/?tab=details"
          target="_blank"
          className="text-white/80 hover:text-white transition-colors duration-200"
        >
          NASA International Space Apps Challenge 2023
        </Link>
        <p className="mt-2">Developed by Lovelaces Team 🤍</p>
        <a
          href="https://storyset.com/online"
          target="_blank"
          className="text-white/60 hover:text-white/80 text-sm transition-colors duration-200 mt-4 block"
        >
          Online illustrations by Storyset
        </a>
      </div>
    </footer>
  )
}

export default Footer