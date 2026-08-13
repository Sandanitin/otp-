export default function ContactPage({ onApply }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-center">
      {/* Header */}
      <div className="mb-12 animate-fade-up">
        <span className="section-label">Tab: Contact</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          Interested in working <span className="gradient-text">with OPT Guide?</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
      </div>

      <div className="glass-card p-8 md:p-12 glow-gold animate-fade-up delay-100 space-y-6 text-[16px] text-slate-800 dark:text-slate-200 leading-relaxed">
        <p className="text-[18px] font-medium text-slate-950 dark:text-white">
          Start by completing the Application Form.
        </p>
        <p>
          If approved, you will receive next steps for scheduling and payment.
        </p>
        <p className="text-[20px] font-serif text-[#ff8540] italic pt-4">
          Precision for your next step starts with intent.
        </p>
        <div className="pt-6">
          <button onClick={onApply} className="btn-primary px-10">
            Complete Application Form
          </button>
        </div>
      </div>
    </div>
  );
}
