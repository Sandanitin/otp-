export default function ApproachPage({ onApply }) {
  const steps = [
    {
      num: '01',
      title: 'You Complete an Application',
      desc: 'Every candidate fills out our structured application form. This is not a formality—it is how we assess seriousness, preparedness, and alignment before any conversation takes place.',
    },
    {
      num: '02',
      title: 'We Review Personally',
      desc: 'Every application is read and evaluated by our team. We look for clarity of goals, effort already invested, and readiness for guidance—not just interest.',
    },
    {
      num: '03',
      title: 'Approval & Confirmation',
      desc: 'If there is strong alignment, you receive a confirmation email. A payment link is sent to complete the booking, and a calendar link follows to block time.',
    },
    {
      num: '04',
      title: 'Focused Session',
      desc: 'The session is structured, high-signal, and built around your specific situation. This is not a generic consultation—it is tailored preparation and strategy.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-up">
        <span className="section-label">Our Approach</span>
        <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[52px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          Intentionally <span className="gradient-text">selective</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-6" />
        <p className="text-[16px] text-slate-800 dark:text-slate-200 max-w-2xl mx-auto leading-relaxed">
          This is not a "pay and talk" service. Before any paid session is offered, candidates must
          complete an application designed to assess seriousness, preparedness, and intent.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Corporate Image (Left) */}
        <div className="lg:col-span-5 animate-fade-up delay-100 lg:sticky lg:top-28">
          <div className="relative rounded-2xl overflow-hidden glass-card glow-gold p-2">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
              alt="Our Selective Evaluation Approach"
              className="w-full h-[320px] object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Process steps (Right) */}
        <div className="lg:col-span-7 relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#ff8540]/40 via-[#ff8540]/20 to-transparent hidden md:block" />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`relative flex flex-col sm:flex-row gap-4 sm:gap-8 animate-fade-up`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Step circle */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff8540]/20 to-[#ff8540]/5 border border-[#ff8540]/30 flex items-center justify-center">
                    <span className="text-[13px] font-black text-[#ff8540] tracking-widest">{step.num}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 glass-card glass-card-hoverable p-6 mb-0">
                  <h3 className="text-[18px] font-bold text-slate-950 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-[14px] text-slate-800 dark:text-slate-200 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* If approved section */}
      <div className="mt-16 glass-card glass-card-hoverable p-8 border-[rgba(255,133,64,0.25)] glow-gold animate-fade-up delay-400">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#ff8540]/15 flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-5 h-5 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-[20px] font-bold text-[#ff8540] mb-3">If approved:</h3>
            <ul className="space-y-2">
              {[
                'You will receive a confirmation email',
                'A payment link will be sent to complete the booking',
                'A calendar link will be shared to block time',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[14px] text-slate-800 dark:text-slate-200">
                  <svg className="w-4 h-4 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-slate-800/70 dark:text-slate-200/70 italic">
              This process ensures focused conversations, high-signal guidance, and meaningful outcomes for both sides.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center animate-fade-up delay-500">
        <button onClick={onApply} className="btn-primary">
          Start Your Application
        </button>
      </div>
    </div>
  );
}
