'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, BookOpen, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='fixed top-0 left-0 w-full z-50 bg-[#030712]/90 backdrop-blur-md border-b border-gray-800/80 transition-all duration-300 shadow-2xl'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-20'>
          {/* Logo with interactive hover */}
          <a
            href='#'
            className='flex items-center gap-3 text-lg font-bold tracking-wide text-white group'
          >
            <span className='p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-900 text-white shadow-lg shadow-blue-900/50 group-hover:scale-125 group-hover:rotate-6 transition-all duration-300'>
              <BookOpen className='w-5 h-5' />
            </span>
            <span className='text-lg sm:text-xl lg:text-2xl bg-gradient-to-r from-rose-500 via-purple-500 via-blue-400 to-emerald-400 bg-clip-text text-transparent group-hover:brightness-110 transition-all duration-300'>
              Abdo <span className='font-normal'>Ashraf</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className='hidden md:flex items-center gap-8 text-sm font-medium'>
            <Link
              href='#hero'
              className='bg-gradient-to-r from-rose-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:brightness-125 hover:scale-110 transition-all duration-200'
            >
              Home
            </Link>
            <Link
              href='#gallery'
              className='bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent hover:brightness-125 hover:scale-110 transition-all duration-200'
            >
              Gallery
            </Link>
            <Link
              href='#whyme'
              className='bg-gradient-to-r from-blue-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent hover:brightness-125 hover:scale-110 transition-all duration-200'
            >
              Philosophy
            </Link>
            <Link
              href='#contact'
              className='bg-gradient-to-r from-emerald-400 via-purple-400 to-rose-400 bg-clip-text text-transparent hover:brightness-125 hover:scale-110 transition-all duration-200'
            >
              Contact
            </Link>
          </div>

          {/* CTA Button with active scaling */}
          <div className='hidden md:block'>
            <Link
              href='#contact'
              className='px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-rose-600 via-purple-600 via-blue-600 to-emerald-500 rounded-xl shadow-lg shadow-purple-950/60 hover:scale-110 hover:brightness-110 hover:shadow-rose-900/70 active:scale-95 transition-all duration-300 inline-block'
            >
              Book a Trial
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className='md:hidden flex items-center'>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className='text-gray-300 hover:text-white p-2 rounded-lg bg-gray-900 border border-gray-800'
            >
              {isOpen ? (
                <X className='w-6 h-6' />
              ) : (
                <Menu className='w-6 h-6' />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className='md:hidden bg-[#030712] border-b border-gray-800 px-6 py-5 space-y-3'>
          <a
            href='#hero'
            onClick={() => setIsOpen(false)}
            className='block py-2 text-gray-300 hover:text-emerald-400 font-medium'
          >
            Home
          </a>
          <a
            href='#gallery'
            onClick={() => setIsOpen(false)}
            className='block py-2 text-gray-300 hover:text-blue-400 font-medium'
          >
            Gallery
          </a>
          <a
            href='#whyme'
            onClick={() => setIsOpen(false)}
            className='block py-2 text-gray-300 hover:text-rose-400 font-medium'
          >
            Philosophy
          </a>
          <a
            href='#contact'
            onClick={() => setIsOpen(false)}
            className='block py-2 text-gray-300 hover:text-amber-400 font-medium'
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
