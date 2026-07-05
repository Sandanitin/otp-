export default function TransparencyPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-up">
        <span className="section-label">Transparency & Disclaimer</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          Honest by <span className="gradient-text">Design</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
        <p className="text-[16px] text-slate-800 dark:text-slate-200 max-w-xl mx-auto leading-relaxed">
          Understanding what OPT Guide is—and is not—is the foundation of our service.
        </p>
      </div>

      {/* Corporate Image Banner */}
      <div className="max-w-4xl mx-auto mb-16 animate-fade-up delay-75">
        <div className="relative rounded-2xl overflow-hidden glass-card glow-gold p-2">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
            alt="Honest by Design Transparency Illustration"
            className="w-full h-64 md:h-80 object-cover rounded-xl"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* What OPT Guide Does NOT do */}
        <div className="animate-fade-up delay-100">
          <div className="glass-card glass-card-hoverable p-8 h-full border-red-500/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-[18px] font-bold text-red-400">OPT Guide does NOT:</h3>
            </div>
            <ul className="space-y-4">
              {[
                { item: 'Provide job placement services', detail: 'We are an advisory service, not a placement agency.' },
                { item: 'Guarantee employment outcomes', detail: 'Success depends on individual effort and market conditions.' },
                { item: 'Offer immigration or legal advice', detail: 'Always consult a qualified immigration attorney for legal matters.' },
              ].map((entry, i) => (
                <li key={i} className="flex gap-4 p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <div className="text-[14px] font-semibold text-slate-950 dark:text-white">{entry.item}</div>
                    <div className="text-[12px] text-slate-800 dark:text-slate-200 mt-0.5">{entry.detail}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* What OPT Guide provides */}
        <div className="animate-fade-up delay-200">
          <div className="glass-card glass-card-hoverable p-8 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#ff8540]/10 border border-[#ff8540]/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[18px] font-bold text-[#ff8540]">What we do provide:</h3>
            </div>
            <ul className="space-y-4">
              {[
                { item: 'Real-world recruiting experience', detail: 'Guidance based on actual U.S. hiring practices.' },
                { item: 'Hiring practice insights', detail: 'What recruiters look for and common candidate mistakes.' },
                { item: 'Market observations', detail: 'Current understanding of OPT-related hiring trends.' },
              ].map((entry, i) => (
                <li key={i} className="flex gap-4 p-4 rounded-xl bg-[rgba(255,133,64,0.03)] border border-[rgba(255,133,64,0.1)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#ff8540] flex-shrink-0 mt-2" />
                  <div>
                    <div className="text-[14px] font-semibold text-slate-950 dark:text-white">{entry.item}</div>
                    <div className="text-[12px] text-slate-800 dark:text-slate-200 mt-0.5">{entry.detail}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Official source */}
      <div className="mt-10 glass-card glass-card-hoverable p-8 animate-fade-up delay-300">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="text-[15px] font-bold text-slate-950 dark:text-white mb-1">Official OPT Resources</h4>
            <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed mb-3">
              For official OPT rules and eligibility, always refer to USCIS directly. We encourage candidates to validate information from official sources and use OPT Guide for interpretation, preparation, and strategy—not legal advice.
            </p>
            <a
              href="https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13px] text-[#ff8540] hover:text-[#ffaa73] transition-colors duration-200"
            >
              USCIS – Optional Practical Training (OPT) for F-1 Students
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom note */}
      <div className="mt-8 p-5 rounded-xl border border-[rgba(255,133,64,0.1)] bg-[rgba(255,133,64,0.02)] text-center animate-fade-up delay-400">
        <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed max-w-2xl mx-auto">
          All guidance is based on real-world recruiting experience, hiring practices, and market observations.
          Success ultimately depends on <strong className="text-slate-950 dark:text-white">individual effort, preparation, and market conditions</strong>.
        </p>
      </div>
    </div>
  );
}
