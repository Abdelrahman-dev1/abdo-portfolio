'use client';

import { portfolioData } from '@/data/portfolioData';
import { BookOpen, Award, Star } from 'lucide-react';

export default function WhyMe() {
  const { whyMe } = portfolioData;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return (
          <BookOpen className='w-7 h-7 text-blue-400 group-hover:rotate-6 transition-transform duration-300' />
        );
      case 'Palette':
        return (
          <Award className='w-7 h-7 text-indigo-400 group-hover:scale-110 transition-transform duration-300' />
        );
      case 'Zap':
        return (
          <Star className='w-7 h-7 text-rose-400 group-hover:rotate-12 transition-transform duration-300' />
        );
      default:
        return <BookOpen className='w-7 h-7 text-blue-400' />;
    }
  };

  return (
    <section
      id='whyme'
      className='py-24 bg-[#07090e] relative border-y border-slate-800/80 overflow-hidden'
    >
      {/* Subtle Ambient Glow */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none' />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight mb-4'>
            Why{' '}
            <span className='bg-gradient-to-r from-blue-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent'>
              Choose Me?
            </span>
          </h2>
          <p className='text-slate-300 text-base sm:text-lg leading-relaxed'>
            Specialized methods and structured standards designed for steady
            student progress and active engagement
          </p>
        </div>

        {/* Feature Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {whyMe.map((item, index) => (
            <div
              key={item.title ?? index}
              className='p-8 bg-[#0e1626]/90 border border-slate-800 rounded-3xl hover:border-blue-500/60 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-950/60 transition-all duration-300 flex flex-col items-start group'
            >
              <div className='p-4 rounded-2xl bg-[#07090e] border border-slate-800 mb-6 group-hover:border-blue-500/40 group-hover:bg-blue-950/30 transition-all duration-300'>
                {getIcon(item.icon)}
              </div>
              <h3 className='text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300'>
                {item.title}
              </h3>
              <p className='text-slate-300 text-sm sm:text-base leading-relaxed'>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
