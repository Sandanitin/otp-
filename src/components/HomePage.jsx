export default function HomePage({ onApply }) {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* About Section with Corporate Image */}
      <div className="grid lg:grid-cols-12 gap-12 mt-8 items-center">
        {/* Main description (Left) */}
        <div className="lg:col-span-7 animate-fade-up">
          <span className="section-label">About OPT Guide</span>
          <h2 className="mt-4 text-[36px] md:text-[44px] font-['DM_Serif_Display'] leading-tight text-slate-950 dark:text-white">
            Precision guidance for your<br />
            <span className="gradient-text">U.S. career journey</span>
          </h2>
          <div className="gold-divider my-6" />
          <div className="space-y-5 text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
            <p>
              OPT Guide is designed to help international students and early-career professionals
              navigate the OPT journey with clarity, structure, and confidence.
            </p>
            <p>
              We focus on preparation, decision making, and execution—not job guarantees. Our
              goal is to equip you with the right mindset, strategy, and actionable guidance so you
              can approach your career intentionally and competitively in the U.S. job market.
            </p>
            <p>
              Whether you are preparing for OPT, actively job searching, or feeling uncertain about
              next steps, OPT Guide helps you understand hiring expectations, avoid common
              pitfalls, and move forward with precision.
            </p>
          </div>
        </div>

        {/* Corporate Image (Right) */}
        <div className="lg:col-span-5 animate-fade-up delay-100">
          <div className="relative rounded-2xl overflow-hidden glass-card glow-gold p-2">
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
              alt="U.S. Career Journey Illustration"
              className="w-full h-[340px] object-cover rounded-xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] dark:shadow-none"
            />
          </div>
        </div>
      </div>

      {/* What we do / don't (Moved below) */}
      <div className="grid md:grid-cols-2 gap-8 mt-20 animate-fade-up delay-200">
        {/* Don't */}
        <div className="glass-card glass-card-hoverable p-8 border-red-500/10 hover:border-red-500/20 hover:shadow-[0_20px_40px_rgba(239,68,68,0.02)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <span className="text-[14px] font-bold tracking-wide uppercase text-red-500 dark:text-red-400">What we do not promise</span>
          </div>
          <ul className="space-y-4">
            {[
              { title: 'No job placement', desc: 'We do not find jobs or match candidates directly with employers.' },
              { title: 'No sponsorship guarantees', desc: 'Visa and sponsorship outcomes remain candidate/employer responsibilities.' },
              { title: 'No shortcuts', desc: 'We do not sell quick solutions or offer automated application channels.' }
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-red-500">✕</span>
                </div>
                <div>
                  <div className="text-[14px] font-bold text-slate-950 dark:text-white">{item.title}</div>
                  <div className="text-[12px] text-slate-800 dark:text-slate-200 mt-0.5">{item.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Do */}
        <div className="glass-card glass-card-hoverable p-8 border-[rgba(255,133,64,0.25)] hover:border-[#ff8540]/45 hover:shadow-[0_20px_40px_rgba(255,133,64,0.03)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#ff8540]/10 border border-[#ff8540]/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-[14px] font-bold tracking-wide uppercase text-[#ff8540]">What we do deliver</span>
          </div>
          <ul className="space-y-4">
            {[
              { title: 'Honest, experience-driven guidance', desc: 'Practical advice sourced directly from real U.S. recruitment.' },
              { title: 'Clear expectations around hiring realities', desc: 'Understanding what recruiters expect and common pitfalls to avoid.' },
              { title: 'Structured preparation and accountability', desc: 'Actionable steps and frameworks to build competitive resumes and strategies.' },
              { title: 'Confidence rooted in readiness', desc: 'Moving forward with strategic alignment instead of hope.' }
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#ff8540]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-[#ff8540]">✓</span>
                </div>
                <div>
                  <div className="text-[14px] font-bold text-slate-950 dark:text-white">{item.title}</div>
                  <div className="text-[12px] text-slate-800 dark:text-slate-200 mt-0.5">{item.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stats strip */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 animate-fade-up delay-300">
        {[
          {
            icon: (
              <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            ),
            label: 'U.S. Based Only',
            desc: 'Exclusively for candidates physically in the U.S.'
          },
          {
            icon: (
              <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            ),
            label: 'Application First',
            desc: 'No pay-and-talk transactional model.'
          },
          {
            icon: (
              <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            ),
            label: 'Manual Review',
            desc: 'Every application reviewed personally by the team.'
          },
          {
            icon: (
              <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            ),
            label: 'Advisory Only',
            desc: 'Strategy and preparation focused guidance.'
          },
        ].map((stat, i) => (
          <div key={i} className="glass-card glass-card-hoverable p-6 text-left hover:border-[#ff8540]/30 hover:glow-gold transition-all duration-300 flex flex-col justify-start h-full gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#ff8540]/10 border border-[#ff8540]/25 flex items-center justify-center flex-shrink-0">
              {stat.icon}
            </div>
            <div>
              <div className="text-[14px] font-bold text-[#ff8540] mb-1">{stat.label}</div>
              <div className="text-[12px] text-slate-800 dark:text-slate-200 leading-relaxed">{stat.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Banner */}
      <div className="mt-20 relative rounded-2xl overflow-hidden glass-card glass-card-hoverable glow-gold p-12 text-center animate-fade-up delay-400 border-[#ff8540]/20 hover:border-[#ff8540]/35">
        <div className="absolute inset-0 bg-gradient-to-br from-[#ff8540]/5 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10">
          <span className="section-label">Ready to begin?</span>
          <h3 className="mt-3 text-[28px] md:text-[32px] font-['DM_Serif_Display'] text-slate-950 dark:text-white leading-tight max-w-xl mx-auto">
            Precision for your next step starts with intent.
          </h3>
          <p className="mt-4 text-[14px] text-slate-800 dark:text-slate-200 max-w-lg mx-auto leading-relaxed">
            All applications are reviewed manually. Approved candidates receive a calendar link and payment instructions via email.
          </p>
          <button onClick={onApply} className="btn-primary mt-8 px-10">
            Submit Your Application
          </button>
        </div>
      </div>
    </div>
  );
}
