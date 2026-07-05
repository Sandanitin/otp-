export default function ServicesPage({ onApply }) {
  const focusAreas = [
    'OPT strategy and timelines',
    'Job search readiness assessment',
    'Resume and positioning feedback',
    'Understanding U.S. hiring expectations',
    'Role targeting and market alignment',
    'Recruiter and hiring manager perspectives',
    'Decision-making support during uncertainty',
  ];

  const formAreas = [
    'Your current career stage',
    'Your OPT or visa status',
    'Job search readiness',
    'Level of effort and commitment',
    'Clarity of goals',
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-up">
        <span className="section-label">Services</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          1:1 Career <span className="gradient-text">Strategy Sessions</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
        <p className="text-[16px] text-slate-800 dark:text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Sessions are designed for international students and early-career professionals who
          want clarity, structure, and honest feedback.
        </p>
      </div>

      {/* Corporate Image Banner */}
      <div className="max-w-4xl mx-auto mb-16 animate-fade-up delay-75">
        <div className="relative rounded-2xl overflow-hidden glass-card glow-gold p-2">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
            alt="1:1 Career Strategy Sessions illustration"
            className="w-full h-64 md:h-80 object-cover rounded-xl"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Session formats */}
        <div className="animate-fade-up delay-100">
          <div className="glass-card glass-card-hoverable p-8 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#ff8540]/10 border border-[#ff8540]/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[18px] font-bold text-slate-950 dark:text-white">Session Formats</h3>
            </div>

            <div className="space-y-3">
              {[
                { duration: '45 min', label: 'Focused Strategy Session', desc: 'Targeted deep-dive on one or two key areas' },
                { duration: '60 min', label: 'Deep Dive Session', desc: 'Comprehensive review with extended Q&A' },
                { duration: 'Extended', label: 'Extended Sessions', desc: 'As applicable based on candidate needs' },
              ].map((fmt, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50/50 dark:bg-[rgba(255,255,255,0.02)] border border-slate-100 dark:border-[rgba(255,133,64,0.08)] hover:border-slate-200 dark:hover:border-[rgba(255,133,64,0.2)] transition-colors duration-200">
                  <div className="flex-shrink-0 text-center w-14">
                    <div className="text-[13px] font-black text-[#ff8540]">{fmt.duration}</div>
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-slate-950 dark:text-white">{fmt.label}</div>
                    <div className="text-[12px] text-slate-800 dark:text-slate-200 mt-0.5">{fmt.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[rgba(255,133,64,0.05)] border border-[rgba(255,133,64,0.12)]">
              <p className="text-[12px] text-slate-800 dark:text-slate-200 text-center italic">
                Sessions are advisory and preparatory, not transactional.
              </p>
            </div>
          </div>
        </div>

        {/* Focus areas */}
        <div className="animate-fade-up delay-200">
          <div className="glass-card glass-card-hoverable p-8 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#ff8540]/10 border border-[#ff8540]/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-[18px] font-bold text-slate-950 dark:text-white">Typical Focus Areas</h3>
            </div>

            <ul className="space-y-2">
              {focusAreas.map((area, i) => (
                <li key={i} className="flex items-start gap-3 py-2 border-b border-slate-100 dark:border-[rgba(255,133,64,0.06)] last:border-0">
                  <svg className="w-4 h-4 text-[#ff8540] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span className="text-[14px] text-slate-800 dark:text-slate-200">{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Application form requirement */}
      <div className="mt-10 glass-card glass-card-hoverable p-8 border-[rgba(255,133,64,0.2)] glow-gold animate-fade-up delay-300">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#ff8540]/10 border border-[#ff8540]/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-[18px] font-bold text-slate-950 dark:text-white">Application Form <span className="text-[#ff8540] text-[13px]">(Required)</span></h3>
            </div>
            <p className="text-[14px] text-slate-800 dark:text-slate-200 leading-relaxed mb-4">
              All candidates must complete an application before scheduling a session. The form is designed to understand:
            </p>
            <ul className="space-y-2">
              {formAreas.map((a, i) => (
                <li key={i} className="flex items-center gap-2 text-[13px] text-slate-800 dark:text-slate-200">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#ff8540]/60" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between">
            <div className="p-4 rounded-xl bg-[rgba(255,133,64,0.05)] border border-[rgba(255,133,64,0.12)] text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
              <strong className="text-[#ff8540]">Note:</strong> Completion of the form does not guarantee approval.
              Applications are reviewed manually. Only approved candidates will receive scheduling and payment instructions.
            </div>
            <button onClick={onApply} className="btn-primary mt-6 w-full">
              Complete Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
