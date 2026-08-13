export default function HomePage({ onApply }) {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Hero / Header Section */}
      <div className="grid lg:grid-cols-12 gap-12 mt-8 items-center">
        {/* Main description (Left) */}
        <div className="lg:col-span-7 animate-fade-up">
          <span className="section-label">OPT Guide</span>
          <h1 className="mt-4 text-[36px] md:text-[52px] font-['DM_Serif_Display'] leading-tight text-slate-950 dark:text-white">
            PRECISION for your <span className="gradient-text">next step</span>
          </h1>
          <div className="gold-divider my-6" />
          <div className="space-y-5 text-[16px] text-slate-800 dark:text-slate-200 leading-relaxed">
            <p>
              OPT Guide is designed to help international students and early-career professionals navigate the OPT journey with clarity, structure, and confidence.
            </p>
            <p>
              We focus on preparation, decision making, and execution—not job guarantees. Our goal is to equip you with the right mindset, strategy, and actionable guidance so you can approach your career intentionally and competitively in the U.S. job market.
            </p>
            <p>
              Whether you are preparing for OPT, actively job searching, or feeling uncertain about next steps, OPT Guide helps you understand hiring expectations, avoid common pitfalls, and move forward with precision.
            </p>
          </div>
        </div>

        {/* Corporate Image (Right) */}
        <div className="lg:col-span-5 animate-fade-up delay-100">
          <div className="relative rounded-2xl overflow-hidden glass-card glow-gold p-2">
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
              alt="U.S. Career Journey"
              className="w-full h-[340px] object-cover rounded-xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] dark:shadow-none"
            />
          </div>
        </div>
      </div>

      {/* What we do not promise / What we do deliver */}
      <div className="grid md:grid-cols-2 gap-8 mt-16 animate-fade-up delay-200">
        {/* What we do not promise */}
        <div className="glass-card glass-card-hoverable p-8 border-red-500/10 hover:border-red-500/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-[20px] font-bold text-slate-950 dark:text-white">What we do not promise:</h2>
          </div>
          <ul className="space-y-4">
            {[
              'No job placement',
              'No sponsorship guarantees',
              'No shortcuts',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[15px] text-slate-800 dark:text-slate-200">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What we do deliver */}
        <div className="glass-card glass-card-hoverable p-8 border-[#ff8540]/25 hover:border-[#ff8540]/45">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#ff8540]/10 border border-[#ff8540]/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-[20px] font-bold text-slate-950 dark:text-white">What we do deliver:</h2>
          </div>
          <ul className="space-y-4">
            {[
              'Honest, experience driven guidance',
              'Clear expectations around hiring realities',
              'Structured preparation and accountability',
              'Confidence rooted in readiness',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[15px] text-slate-800 dark:text-slate-200">
                <span className="w-2 h-2 rounded-full bg-[#ff8540] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center animate-fade-up delay-300">
        <button onClick={onApply} className="btn-primary">
          Start Your Application
        </button>
      </div>
    </div>
  );
}
