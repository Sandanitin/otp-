export default function TransparencyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-up">
        <span className="section-label">Tab: Transparency & Disclaimer</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          Transparency & <span className="gradient-text">Disclaimer</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
      </div>

      <div className="space-y-8 animate-fade-up delay-100">
        {/* OPT Guide does not block */}
        <div className="glass-card p-8 border-red-500/10">
          <h3 className="text-[20px] font-bold text-slate-950 dark:text-white mb-4">OPT Guide does not:</h3>
          <ul className="space-y-3">
            {[
              'Provide job placement services',
              'Guarantee employment outcomes',
              'Offer immigration or legal advice',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[16px] text-slate-800 dark:text-slate-200">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Real-world guidance */}
        <div className="glass-card p-8 space-y-4 text-[16px] text-slate-800 dark:text-slate-200 leading-relaxed">
          <p>
            All guidance is based on real-world recruiting experience, hiring practices, and market observations.
          </p>
          <p>
            Success ultimately depends on individual effort, preparation, and market conditions.
          </p>
        </div>

        {/* USCIS Link */}
        <div className="glass-card p-8 space-y-4 border-[#ff8540]/20">
          <p className="text-[16px] text-slate-800 dark:text-slate-200 leading-relaxed">
            For official OPT rules and eligibility, always refer to USCIS:
          </p>
          <a
            href="https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-[#ff8540] hover:underline font-medium text-[15px] break-all"
          >
            https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students
          </a>
          <p className="text-[16px] text-slate-800 dark:text-slate-200 leading-relaxed pt-2">
            We encourage candidates to validate information directly from official sources and use OPT Guide for interpretation, preparation, and strategy, not legal advice.
          </p>
        </div>
      </div>
    </div>
  );
}
