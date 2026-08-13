export default function ApproachPage({ onApply }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-up">
        <span className="section-label">Tab: Our Approach</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          OPT Guide is <span className="gradient-text">intentionally selective</span>.
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
      </div>

      <div className="glass-card p-8 md:p-10 space-y-6 text-[16px] text-slate-800 dark:text-slate-200 leading-relaxed animate-fade-up delay-100">
        <p>
          This is not a “pay and talk” service. Before any paid session is offered, candidates must complete an application form designed to assess seriousness, preparedness, and intent.
        </p>
        <p>
          Every applicant is reviewed personally. Sessions are approved only when there is a strong alignment between the candidate’s goals and the guidance we provide.
        </p>

        <div className="p-6 rounded-xl bg-[rgba(255,133,64,0.05)] border border-[rgba(255,133,64,0.15)] space-y-3">
          <h3 className="text-[18px] font-bold text-[#ff8540]">If approved:</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#ff8540]" />
              <span>You will receive a confirmation email</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#ff8540]" />
              <span>A payment link will be sent to complete the booking</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <p>Completion of the form does not guarantee approval.</p>
          <p>Applications are reviewed manually. Only approved candidates will receive scheduling and payment instructions.</p>
        </div>

        {/* Interested in working with OPT Guide section */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-[#ff8540]/10 via-transparent to-transparent border border-[#ff8540]/20 space-y-3 mt-6">
          <h3 className="text-[20px] font-bold text-slate-950 dark:text-white">Interested in working with OPT Guide?</h3>
          <p className="text-[15px] text-slate-800 dark:text-slate-200">Start by completing the Application Form.</p>
          <p className="text-[15px] text-slate-800 dark:text-slate-200">If approved, you will receive next steps for scheduling and payment.</p>
          <p className="text-[17px] font-serif text-[#ff8540] italic pt-2">Precision for your next step starts with intent.</p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center animate-fade-up delay-200">
        <button onClick={onApply} className="btn-primary px-10">
          Complete Application Form
        </button>
      </div>
    </div>
  );
}
