'use client';

export default function Footer() {
  return (
    <footer className='relative py-10 border-t border-slate-800/80 bg-[#07090e] text-center text-sm text-slate-400 overflow-hidden group'>
      {/* Subtle Animated Ambient Glow */}
      <div className='pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-80 h-24 bg-gradient-to-r from-blue-600/15 via-indigo-500/15 to-rose-500/15 blur-2xl group-hover:scale-125 group-hover:opacity-100 opacity-75 transition-all duration-700' />

      <div className='relative z-10 max-w-7xl mx-auto px-4'>
        <p className='transition-transform duration-300 group-hover:-translate-y-0.5'>
          Designed &amp; Developed with excellence by{' '}
          <span className='inline-block font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent transition-transform duration-300 group-hover:scale-105'>
            Abdo Ashraf
          </span>{' '}
          <span className='text-slate-500 transition-colors duration-300 group-hover:text-slate-300'>
            © 2026
          </span>
        </p>
      </div>
    </footer>
  );
}
