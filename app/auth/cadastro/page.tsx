'use client'

import { useState } from 'react'
import Link from 'next/link'
import { User, Mail, Lock, Globe } from 'lucide-react'

const CadastroPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'work',
    privacy: 'no',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Cadastro:', formData)
    // Aqui você pode adicionar a lógica de cadastro
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-[#113946] mb-6">Register</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
              Full name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-[#113946] focus:ring-2 focus:ring-[#113946]/20 outline-none transition-all duration-200"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              E-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-[#113946] focus:ring-2 focus:ring-[#113946]/20 outline-none transition-all duration-200"
                placeholder="Enter your e-mail"
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-[#113946] focus:ring-2 focus:ring-[#113946]/20 outline-none transition-all duration-200"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
              Confirm password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-[#113946] focus:ring-2 focus:ring-[#113946]/20 outline-none transition-all duration-200"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Choose what you want to do:
            </label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="userType"
                  value="publish"
                  checked={formData.userType === 'publish'}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#113946] focus:ring-[#113946]"
                />
                <span className="text-sm text-gray-700">Publish project</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="userType"
                  value="work"
                  checked={formData.userType === 'work'}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#113946] focus:ring-[#113946]"
                />
                <span className="text-sm text-gray-700">Work</span>
              </label>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              I prefer my personal information not to be publicly visible:
            </label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="privacy"
                  value="yes"
                  checked={formData.privacy === 'yes'}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#113946] focus:ring-[#113946]"
                />
                <span className="text-sm text-gray-700">Yes</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="privacy"
                  value="no"
                  checked={formData.privacy === 'no'}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#113946] focus:ring-[#113946]"
                />
                <span className="text-sm text-gray-700">No</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#113946] text-white py-2 rounded-lg hover:bg-[#1a4d5e] transition-colors duration-200 cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <button className="w-full mt-4 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer">
            <Globe className="h-5 w-5" />
            Google
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-[#113946] hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default CadastroPage