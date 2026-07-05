export default function Footer({ setActiveTab }) {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'approach', label: 'Our Approach' },
    { id: 'services', label: 'Services' },
    { id: 'team', label: 'Team' },
    { id: 'transparency', label: 'Transparency' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="relative border-t border-slate-200 dark:border-[rgba(255,133,64,0.1)] mt-8 py-12 bg-white dark:bg-[#0a0f1e] transition-colors duration-300">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-[rgba(255,133,64,0.3)] to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/logo.png"
                alt="OPT Guide Logo"
                className="h-10 w-auto object-contain rounded-lg"
              />
            </div>
            <p className="text-[12px] text-slate-800 dark:text-slate-200 leading-relaxed">
              Advisory guidance for international students and early-career professionals navigating the U.S. job market.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-[11px] font-bold tracking-wide uppercase text-[#718096] dark:text-slate-200 mb-3">Navigate</p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className="text-left text-[13px] text-slate-800 dark:text-slate-200 hover:text-[#ff8540] transition-colors duration-150"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social + CTA */}
          <div>
            <p className="text-[11px] font-bold tracking-wide uppercase text-[#718096] dark:text-slate-200 mb-3">Follow</p>
            <div className="flex flex-col gap-2 mb-5">
              <a
                href="https://www.linkedin.com/company/opt-guide1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[13px] text-slate-800 dark:text-slate-200 hover:text-[#ff8540] transition-colors"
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
                className="flex items-center gap-2 text-[13px] text-slate-800 dark:text-slate-200 hover:text-[#ff8540] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                Instagram
              </a>
            </div>
            <button
              onClick={() => setActiveTab('apply')}
              className="text-[12px] font-bold uppercase tracking-wide px-4 py-2 rounded-lg bg-[rgba(255,133,64,0.08)] dark:bg-[rgba(255,133,64,0.1)] border border-[rgba(255,133,64,0.2)] dark:border-[rgba(255,133,64,0.25)] text-[#ff8540] hover:bg-[rgba(255,133,64,0.15)] dark:hover:bg-[rgba(255,133,64,0.18)] transition-all duration-200"
            >
              Apply Now →
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-divider mt-10 mb-6 bg-slate-200 dark:bg-slate-800" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-slate-800 dark:text-slate-200">
          <div className="flex flex-col gap-1">
            <p>© {new Date().getFullYear()} OPT Guide. All rights reserved.</p>
            <p className="text-slate-500 dark:text-slate-400 text-[10px]">
              Designed and Developed by{' '}
              <a
                href="https://www.vikrin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff8540] transition-colors underline decoration-dotted"
              >
                Vikrin Pvt Ltd.
              </a>
            </p>
          </div>
          <p className="text-center md:max-w-md">
            OPT Guide provides advisory guidance only. No job placement or employment guarantees.
          </p>
          <a
            href="https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#c8a96e] dark:hover:text-[#c8a96e] transition-colors"
          >
            Official OPT Info → USCIS
          </a>
        </div>
      </div>
    </footer>
  );
}
