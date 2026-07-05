export default function TeamPage() {
  const expertise = [
    { icon: '🎯', label: 'Recruiting Execution', desc: 'End-to-end hiring process from sourcing to offers' },
    { icon: '📊', label: 'Hiring Strategy', desc: 'Talent planning for startups to large organizations' },
    { icon: '🧭', label: 'Career Mentorship', desc: 'Early-career to senior leadership guidance' },
    { icon: '⚕️', label: 'Industry Experience', desc: 'Technology, healthcare, and enterprise sectors' },
  ];

  const values = [
    { title: 'Practical', desc: 'Grounded in real-world recruiting and hiring experience, not theory.' },
    { title: 'Honest', desc: 'No hype, no false promises—just clear expectations and actionable insight.' },
    { title: 'Prepared', desc: 'We help candidates show up ready, not just hopeful.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-up">
        <span className="section-label">The Team</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          The Team Behind <span className="gradient-text">OPT Guide</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
      </div>

      {/* Main bio */}
      <div className="glass-card glass-card-hoverable p-8 md:p-12 mb-10 glow-gold animate-fade-up delay-100">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Team AI Image */}
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <div className="w-32 h-32 rounded-2xl overflow-hidden border border-[#ff8540]/30 shadow-[0_0_30px_rgba(255,133,64,0.15)]">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="OPT Guide Team Silhouette"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1">
            <div className="section-label mb-3">Our Background</div>
            <div className="space-y-4 text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
              <p>
                OPT Guide is led by a dedicated team of seasoned professionals with years of hands-on
                experience at the intersection of recruiting, technology, and career strategy in the
                U.S. job market.
              </p>
              <p>
                The team has supported startups, healthcare platforms, and large organizations, gaining
                deep insight into how hiring actually works—from early-career roles to senior leadership
                positions.
              </p>
              <p>
                Combining real-world recruiting execution, hiring strategy, and mentorship, we provide
                guidance that is practical, grounded, and honest—helping candidates prepare thoughtfully,
                understand expectations clearly, and make informed career decisions without hype or false
                promises.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Expertise grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10 animate-fade-up delay-200">
        {expertise.map((item, i) => (
          <div key={i} className="glass-card glass-card-hoverable p-5 text-center hover:border-[rgba(255,133,64,0.3)] hover:glow-gold transition-all duration-300 group cursor-default">
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
            <div className="text-[13px] font-bold text-slate-950 dark:text-white mb-1">{item.label}</div>
            <div className="text-[11px] text-slate-800 dark:text-slate-200 leading-relaxed">{item.desc}</div>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className="grid md:grid-cols-3 gap-4 animate-fade-up delay-300">
        {values.map((v, i) => (
          <div key={i} className="relative glass-card glass-card-hoverable p-6 overflow-hidden">
            <div className="absolute top-0 right-0 text-[80px] font-black text-[#ff8540]/5 leading-none">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div className="relative z-10">
              <h4 className="text-[16px] font-bold text-[#ff8540] mb-2">{v.title}</h4>
              <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
