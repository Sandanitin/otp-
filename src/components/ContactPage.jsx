export default function ContactPage({ onApply }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-up">
        <span className="section-label">Contact</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          Interested in working<br />
          <span className="gradient-text">with OPT Guide?</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
        <p className="text-[17px] text-slate-800 dark:text-slate-200 max-w-xl mx-auto leading-relaxed">
          Precision for your next step starts with intent.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: CTA and Process Reminder */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main CTA card */}
          <div className="glass-card glass-card-hoverable p-10 glow-gold text-center animate-fade-up delay-100">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff8540]/20 to-[#ff8540]/5 border border-[#ff8540]/30 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-[22px] font-bold text-slate-950 dark:text-white mb-3">Start with the Application Form</h3>
            <p className="text-[14px] text-slate-800 dark:text-slate-200 leading-relaxed mb-6">
              We do not accept cold email or DM inquiries. All candidates must begin by completing the
              structured application form. If approved, you will receive next steps for scheduling and payment.
            </p>
            <button onClick={onApply} className="btn-primary w-full">
              Complete Your Application
            </button>
          </div>

          {/* Process reminder */}
          <div className="glass-card glass-card-hoverable p-6 animate-fade-up delay-200">
            <h4 className="text-[13px] font-bold tracking-wide uppercase text-slate-800 dark:text-slate-200 mb-4">After Submission</h4>
            <div className="space-y-3">
              {[
                'Applications are reviewed manually by our team',
                'Approved candidates receive a confirmation email',
                'Payment link and calendar invite follow approval',
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-[#ff8540]/10 border border-[#ff8540]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[10px] font-black text-[#ff8540]">{i + 1}</span>
                  </div>
                  <span className="text-[13px] text-slate-800 dark:text-slate-200">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Image and Social Links */}
        <div className="lg:col-span-5 space-y-6">
          {/* Premium Tech SVG Illustration */}
          <div className="relative rounded-2xl overflow-hidden glass-card glow-gold p-8 animate-fade-up delay-150 flex items-center justify-center bg-gradient-to-br from-[#ff8540]/5 via-transparent to-transparent min-h-[320px]">
            <svg className="w-full max-w-[260px] h-auto text-[#ff8540]" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="opacity-20" />
              <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="1.5" className="opacity-30" />
              <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="2" className="opacity-40" />
              
              <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-30" />
              <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-30" />
              
              <circle cx="100" cy="20" r="6" fill="#ff8540" />
              <circle cx="100" cy="180" r="6" fill="#ff8540" />
              <circle cx="20" cy="100" r="6" fill="#ff8540" />
              <circle cx="180" cy="100" r="6" fill="#ff8540" />
              
              <circle cx="100" cy="100" r="10" fill="#ff8540" />
              <circle cx="100" cy="100" r="18" stroke="#ff8540" strokeWidth="1" className="opacity-75" />
            </svg>
          </div>

          {/* Social links */}
          <div className="glass-card glass-card-hoverable p-6 animate-fade-up delay-300">
            <h4 className="text-[13px] font-bold tracking-wide uppercase text-slate-800 dark:text-slate-200 mb-4">Follow OPT Guide</h4>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/opt-guide1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[rgba(10,102,194,0.05)] dark:bg-[rgba(10,102,194,0.1)] border border-[rgba(10,102,194,0.15)] dark:border-[rgba(10,102,194,0.2)] text-[13px] font-medium text-slate-800 dark:text-slate-200 hover:text-[#ff8540] dark:hover:text-[#f0ede8] hover:border-[rgba(10,102,194,0.3)] dark:hover:border-[rgba(10,102,194,0.4)] transition-all duration-200"
              >
                <svg className="w-4 h-4 text-[#0a66c2]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/optguide/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[rgba(225,48,108,0.04)] dark:bg-[rgba(225,48,108,0.08)] border border-[rgba(225,48,108,0.15)] dark:border-[rgba(225,48,108,0.2)] text-[13px] font-medium text-slate-800 dark:text-slate-200 hover:text-[#ff8540] dark:hover:text-[#f0ede8] hover:border-[rgba(225,48,108,0.25)] dark:hover:border-[rgba(225,48,108,0.3)] transition-all duration-200"
              >
                <svg className="w-4 h-4 text-[#e1306c]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
