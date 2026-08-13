import { useState, useEffect, useCallback } from 'react';

const slides = [
  {
    id: 1,
    headline: ['Not Pay-and-Talk.', 'Apply First.', 'Earn the Conversation.'],
    subtext: 'Selective mentoring for candidates who are serious, prepared, and intentional.',
    tag: '01 / Selective',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 2,
    headline: ['Clarity Before Calls.', 'Strategy Before Action.'],
    subtext: "We don't sell conversations. We deliver direction backed by real hiring insight.",
    tag: '02 / Strategic',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 3,
    headline: ['No Shortcuts.', 'No Guarantees.', 'Just Hiring Reality.'],
    subtext: 'Understand what recruiters expect—and where most OPT candidates go wrong.',
    tag: '03 / Honest',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 4,
    headline: ['Prepared Candidates Get Signal.', 'Everyone Else Gets Noise.'],
    subtext: 'We work with applicants ready to execute, not just explore.',
    tag: '04 / Execution',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=80',
  },
];

export default function HeroSlider({ onApply }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 400);
  }, [animating]);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0a0f1e] via-[#0d1526] to-[#0a0f1e]" />
        
        {/* Dynamic slide background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out pointer-events-none"
          style={{ 
            backgroundImage: `url(${slide.image})`, 
            opacity: animating ? 0.1 : 0.35,
          }}
        />

        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#ff8540]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#ff8540]/3 blur-[100px] pointer-events-none" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255, 133, 64, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 133, 64, 0.3) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col justify-center w-full">
        {/* Main content */}
        <div className="max-w-3xl">
          {/* Tag */}
          <div
            key={`tag-${current}`}
            className="animate-fade-in inline-flex items-center gap-2 mb-8"
          >
            <div className="w-8 h-px bg-[#ff8540]" />
            <span className="section-label">{slide.tag}</span>
          </div>

          {/* Headline */}
          <h1
            key={`head-${current}`}
            className={`transition-all duration-400 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
            style={{ textShadow: '0 4px 16px rgba(0, 0, 0, 0.95)' }}
          >
            {slide.headline.map((line, i) => (
              <span
                key={i}
                className={`block font-['DM_Serif_Display'] leading-[1.1] ${
                  i === 0 ? 'text-[32px] sm:text-[44px] md:text-[64px] lg:text-[72px] text-[#ff8540] font-bold' : 'text-[32px] sm:text-[44px] md:text-[64px] lg:text-[72px] text-[#f0ede8]'
                }`}
              >
                {line}
              </span>
            ))}
          </h1>

          {/* Subtext */}
          <p
            key={`sub-${current}`}
            className="mt-6 text-[15px] sm:text-[17px] text-slate-200 dark:text-slate-300 font-normal max-w-xl leading-relaxed"
            style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.95)' }}
          >
            {slide.subtext}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button onClick={onApply} className="btn-primary">
              Apply Now
            </button>
            <a
              href="https://www.linkedin.com/company/opt-guide1/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[14px] text-[#9ba3b2] hover:text-[#ff8540] transition-colors duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/optguide/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[14px] text-[#9ba3b2] hover:text-[#ff8540] transition-colors duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Slide navigation dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`slide-dot ${i === current ? 'active' : ''}`}
          />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0f1e] to-transparent pointer-events-none" />
    </section>
  );
}
