export default function TeamPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-up">
        <span className="section-label">Tab: Team</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          The Team Behind <span className="gradient-text">OPT Guide</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
      </div>

      {/* Main text container */}
      <div className="glass-card p-8 md:p-12 glow-gold animate-fade-up delay-100 space-y-6 text-[16px] text-slate-800 dark:text-slate-200 leading-relaxed">
        <p>
          OPT Guide is led by a dedicated team of seasoned professionals with years of hands-on experience at the intersection of recruiting, technology, and career strategy in the U.S. job market.
        </p>
        <p>
          The team has supported startups, healthcare platforms, and large organizations, gaining deep insight into how hiring actually works — from early-career roles to senior leadership positions.
        </p>
        <p>
          Combining real-world recruiting execution, hiring strategy, and mentorship, we provide guidance that is practical, grounded, and honest — helping candidates prepare thoughtfully, understand expectations clearly, and make informed career decisions without hype or false promises.
        </p>
      </div>
    </div>
  );
}
