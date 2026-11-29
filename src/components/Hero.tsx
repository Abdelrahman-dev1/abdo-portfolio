'use client';

import Link from 'next/link';
import { portfolioData } from '@/data/portfolioData';
import { ArrowRight, BookOpen, Flame } from 'lucide-react';

export default function Hero() {
  const { hero } = portfolioData;

  return (
    <section
      id='hero'
      className='relative min-h-screen flex items-center justify-center bg-[#07090e] pt-32 pb-16 overflow-hidden'
    >
      {/* Background Subtle Lighting */}
      <div className='absolute top-1/4 left-1/3 -translate-x-1/2 w-[500px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow' />
      <div className='absolute bottom-1/4 right-1/3 w-[450px] h-[300px] bg-rose-600/10 rounded-full blur-[150px] pointer-events-none' />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full'>
        <div className='flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16'>
          {/* Main Text Content */}
          <div className='flex-1 text-center lg:text-left flex flex-col items-center lg:items-start'>
            {/* Badge */}
            <div className='inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0e1626] border border-blue-500/30 text-blue-300 text-xs sm:text-sm mb-6 shadow-lg shadow-blue-950/40'>
              <BookOpen className='w-4 h-4 text-blue-400' />
              <span>{hero.greeting}</span>
            </div>

            {/* Name & Title */}
            <h1 className='text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight mb-4'>
              {hero.name}
            </h1>
            <p className='text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent mb-6 max-w-xl'>
              {hero.title}
            </p>

            {/* Description */}
            <p className='text-base sm:text-lg text-slate-300 mb-8 max-w-xl leading-relaxed'>
              {hero.description}
            </p>

            {/* Action Buttons */}
            <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto'>
              <Link
                href='#gallery'
                className='w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-base shadow-lg shadow-blue-950/60 hover:from-blue-500 hover:to-indigo-500 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 group'
              >
                <span>{hero.primaryAction}</span>
                <ArrowRight className='w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300' />
              </Link>

              <Link
                href='#contact'
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#0e1626] border border-rose-500/40 text-slate-100 font-bold text-base hover:bg-rose-600/15 hover:border-rose-400/60 active:scale-95 transition-all duration-300'
              >
                <Flame className='w-5 h-5 text-rose-400' />
                <span>{hero.secondaryAction}</span>
              </Link>
            </div>
          </div>

          {/* Floating Image Container */}
          <div className='flex-shrink-0 relative group animate-float'>
            <div className='absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-rose-600 blur-2xl opacity-70 group-hover:opacity-100 transition duration-700' />

            <div className='relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96 rounded-3xl overflow-hidden border-4 border-gray-800 group-hover:border-blue-500 bg-gray-950 shadow-2xl transition-all duration-500'>
              <img
                // src='/meq.jpg'
                src='/fav-me-1.webp'
                alt='Abdo Ashraf'
                className='w-full h-full object-contain scale-110'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
