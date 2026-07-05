import { useState } from 'react';

const initialState = {
  // Section 1
  inUS: '',
  usStatus: '',
  usStatusOther: '',
  cityState: '',
  optStart: '',
  optEnd: '',
  // Section 2
  targetRoles: '',
  whyRoles: '',
  currentStage: '',
  // Section 3
  applyingDuration: '',
  doneItems: [],
  biggestChallenge: '',
  // Section 4
  sessionGoal: '',
  expectation: '',
  understandNoGuarantee: '',
  // Section 5
  whyNow: '',
  actOnFeedback: '',
  careerApproach: '',
  // Section 6
  sessionLength: '',
  finalAck: false,
};

function SectionHeader({ number, title }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff8540]/20 to-[#ff8540]/5 border border-[#ff8540]/30 flex items-center justify-center flex-shrink-0">
        <span className="text-[12px] font-black text-[#ff8540]">{String(number).padStart(2, '0')}</span>
      </div>
      <h3 className="text-[17px] font-bold text-slate-950 dark:text-white">{title}</h3>
    </div>
  );
}

function RadioGroup({ options, value, onChange, name }) {
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label key={opt.value} className="flex items-start gap-3 cursor-pointer group">
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="custom-radio mt-0.5"
          />
          <span className={`text-[14px] transition-colors duration-150 ${value === opt.value ? 'text-slate-950 dark:text-white' : 'text-slate-800 dark:text-slate-200 group-hover:text-slate-700 dark:group-hover:text-slate-200'}`}>
            {opt.label}
          </span>
        </label>
      ))}
    </div>
  );
}

function CheckboxGroup({ options, value, onChange }) {
  const toggle = (v) => {
    if (value.includes(v)) onChange(value.filter((x) => x !== v));
    else onChange([...value, v]);
  };
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label key={opt.value} className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={value.includes(opt.value)}
            onChange={() => toggle(opt.value)}
            className="custom-checkbox mt-0.5"
          />
          <span className={`text-[14px] transition-colors duration-150 ${value.includes(opt.value) ? 'text-slate-950 dark:text-white' : 'text-slate-800 dark:text-slate-200 group-hover:text-slate-700 dark:group-hover:text-slate-200'}`}>
            {opt.label}
          </span>
        </label>
      ))}
    </div>
  );
}

export default function ApplicationForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.inUS) e.inUS = 'Required';
    if (form.inUS === 'no') e.inUS = 'You must be in the U.S. to apply.';
    if (!form.usStatus) e.usStatus = 'Required';
    if (!form.cityState.trim()) e.cityState = 'Required';
    if (!form.targetRoles.trim()) e.targetRoles = 'Required';
    if (!form.whyRoles.trim()) e.whyRoles = 'Required';
    if (!form.currentStage) e.currentStage = 'Required';
    if (!form.applyingDuration) e.applyingDuration = 'Required';
    if (!form.biggestChallenge.trim()) e.biggestChallenge = 'Required';
    if (!form.sessionGoal.trim()) e.sessionGoal = 'Required';
    if (!form.expectation) e.expectation = 'Required';
    if (!form.understandNoGuarantee) e.understandNoGuarantee = 'Required';
    if (!form.whyNow.trim()) e.whyNow = 'Required';
    if (!form.actOnFeedback) e.actOnFeedback = 'Required';
    if (!form.careerApproach) e.careerApproach = 'Required';
    if (!form.sessionLength) e.sessionLength = 'Required';
    if (!form.finalAck) e.finalAck = 'You must acknowledge this statement to submit.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Scroll to first error
      const firstKey = Object.keys(errs)[0];
      document.getElementById(`field-${firstKey}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center animate-fade-up">
        <div className="glass-card p-12 glow-gold">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#ff8540]/30 to-[#ff8540]/5 border border-[#ff8540]/40 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-[#ff8540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-[32px] font-['DM_Serif_Display'] text-slate-950 dark:text-white mb-3">
            Application Submitted
          </h2>
          <div className="gold-divider max-w-xs mx-auto my-5" />
          <p className="text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed mb-6">
            Thank you for applying. Your application has been received and will be reviewed manually.
            If approved, you will receive a calendar link and payment instructions via email.
          </p>
          <div className="p-4 rounded-xl bg-[rgba(255,133,64,0.05)] border border-[rgba(255,133,64,0.12)] text-[13px] text-slate-800 dark:text-slate-200 mb-6">
            ⚠️ Submission does not guarantee approval. All applications are reviewed at our discretion.
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://www.linkedin.com/company/opt-guide1/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[13px] text-slate-800 dark:text-slate-200 hover:text-[#ff8540] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Follow us on LinkedIn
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
              Follow on Instagram
            </a>
          </div>
        </div>
      </div>
    );
  }

  const FieldError = ({ field }) =>
    errors[field] ? (
      <p className="mt-1.5 text-[12px] text-red-400 flex items-center gap-1">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {errors[field]}
      </p>
    ) : null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-up">
        <span className="section-label">Application Form</span>
        <h2 className="mt-4 text-[36px] md:text-[44px] font-['DM_Serif_Display'] text-slate-950 dark:text-white">
          OPT Guide – <span className="gradient-text">Apply Now</span>
        </h2>
        <div className="gold-divider max-w-xs mx-auto my-5" />
        <p className="text-[14px] text-slate-800 dark:text-slate-200 max-w-md mx-auto leading-relaxed">
          For candidates currently in the United States only. All applications are reviewed manually.
          Approved candidates will receive a calendar link and payment instructions via email.
        </p>
        <div className="mt-4 inline-block px-4 py-2 rounded-lg bg-[rgba(200,169,110,0.08)] border border-[rgba(200,169,110,0.15)] text-[12px] text-[#c8a96e]">
          ⚠️ Submission does not guarantee approval
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 animate-fade-up delay-100">

        {/* ── Section 1 ────────────────────────────────── */}
        <div className="glass-card p-8">
          <SectionHeader number={1} title="Eligibility Confirmation" />

          {/* Q1 */}
          <div id="field-inUS" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              1. Are you currently physically located in the United States? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="inUS"
              value={form.inUS}
              onChange={(v) => set('inUS', v)}
              options={[
                { value: 'yes', label: 'Yes' },
                { value: 'no', label: 'No (If No, you are not eligible to apply)' },
              ]}
            />
            <FieldError field="inUS" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q2 */}
          <div id="field-usStatus" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              2. What is your current U.S. status? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="usStatus"
              value={form.usStatus}
              onChange={(v) => set('usStatus', v)}
              options={[
                { value: 'f1-pre-opt', label: 'F-1 Student (Pre-OPT)' },
                { value: 'opt-approved', label: 'OPT Approved' },
                { value: 'opt-pending', label: 'OPT Pending' },
                { value: 'stem-opt', label: 'STEM OPT' },
                { value: 'other', label: 'Other (please specify below)' },
              ]}
            />
            {form.usStatus === 'other' && (
              <input
                type="text"
                className="form-input mt-3"
                placeholder="Please specify your status"
                value={form.usStatusOther}
                onChange={(e) => set('usStatusOther', e.target.value)}
              />
            )}
            <FieldError field="usStatus" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q3 */}
          <div id="field-cityState" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              3. Which U.S. city and state are you currently based in? <span className="text-red-400">*</span>
            </p>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Austin, TX"
              value={form.cityState}
              onChange={(e) => set('cityState', e.target.value)}
            />
            <FieldError field="cityState" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q4 */}
          <div>
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              4. OPT timeline (if applicable)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[12px] text-slate-800 dark:text-slate-200 block mb-1">OPT Start Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.optStart}
                  onChange={(e) => set('optStart', e.target.value)}
                />
              </div>
              <div>
                <label className="text-[12px] text-slate-800 dark:text-slate-200 block mb-1">OPT End Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.optEnd}
                  onChange={(e) => set('optEnd', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Section 2 ────────────────────────────────── */}
        <div className="glass-card p-8">
          <SectionHeader number={2} title="Career Direction" />

          {/* Q5 */}
          <div id="field-targetRoles" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              5. What roles are you actively targeting in the U.S. job market? <span className="text-red-400">*</span>
            </p>
            <textarea
              className="form-input"
              rows={3}
              placeholder="Describe the specific roles, job titles, and industries you are targeting..."
              value={form.targetRoles}
              onChange={(e) => set('targetRoles', e.target.value)}
            />
            <FieldError field="targetRoles" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q6 */}
          <div id="field-whyRoles" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              6. Why are you targeting these roles? <span className="text-red-400">*</span>
            </p>
            <textarea
              className="form-input"
              rows={3}
              placeholder="Briefly explain your reasoning, skills alignment, or background that connects you to these roles..."
              value={form.whyRoles}
              onChange={(e) => set('whyRoles', e.target.value)}
            />
            <FieldError field="whyRoles" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q7 */}
          <div id="field-currentStage">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              7. Which best describes your current stage? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="currentStage"
              value={form.currentStage}
              onChange={(v) => set('currentStage', v)}
              options={[
                { value: 'actively-applying', label: 'Actively applying and interviewing' },
                { value: 'applying-no-response', label: 'Applying but not receiving responses' },
                { value: 'preparing', label: 'Preparing but not yet applying' },
                { value: 'unsure', label: 'Unsure and need direction' },
              ]}
            />
            <FieldError field="currentStage" />
          </div>
        </div>

        {/* ── Section 3 ────────────────────────────────── */}
        <div className="glass-card p-8">
          <SectionHeader number={3} title="Effort & Preparation" />

          {/* Q8 */}
          <div id="field-applyingDuration" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              8. How long have you been actively preparing or applying in the U.S.? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="applyingDuration"
              value={form.applyingDuration}
              onChange={(v) => set('applyingDuration', v)}
              options={[
                { value: 'less-1mo', label: 'Less than 1 month' },
                { value: '1-3mo', label: '1–3 months' },
                { value: '3-6mo', label: '3–6 months' },
                { value: 'more-6mo', label: 'More than 6 months' },
              ]}
            />
            <FieldError field="applyingDuration" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q9 */}
          <div className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              9. Which of the following have you already done? <span className="text-slate-450 dark:text-slate-200 font-normal">(Select all that apply)</span>
            </p>
            <CheckboxGroup
              value={form.doneItems}
              onChange={(v) => set('doneItems', v)}
              options={[
                { value: 'resume', label: 'U.S.-formatted resume' },
                { value: 'linkedin', label: 'Optimized LinkedIn profile' },
                { value: 'mock', label: 'Mock interviews' },
                { value: 'networking', label: 'Networking / referrals' },
                { value: 'recruiter', label: 'Recruiter conversations' },
                { value: 'none', label: 'None yet' },
              ]}
            />
          </div>

          <div className="gold-divider my-5" />

          {/* Q10 */}
          <div id="field-biggestChallenge">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              10. What has been your biggest challenge so far in the U.S. job market? <span className="text-red-400">*</span>
            </p>
            <textarea
              className="form-input"
              rows={3}
              placeholder="Be specific and honest about what has been most difficult..."
              value={form.biggestChallenge}
              onChange={(e) => set('biggestChallenge', e.target.value)}
            />
            <FieldError field="biggestChallenge" />
          </div>
        </div>

        {/* ── Section 4 ────────────────────────────────── */}
        <div className="glass-card p-8">
          <SectionHeader number={4} title="Expectations Alignment (Non-Negotiable)" />

          {/* Q11 */}
          <div id="field-sessionGoal" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              11. What are you hoping to gain from a session with OPT Guide? <span className="text-red-400">*</span>
            </p>
            <textarea
              className="form-input"
              rows={3}
              placeholder="What specific outcomes or insights are you looking for?"
              value={form.sessionGoal}
              onChange={(e) => set('sessionGoal', e.target.value)}
            />
            <FieldError field="sessionGoal" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q12 */}
          <div id="field-expectation" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              12. Which statement best reflects your expectations? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="expectation"
              value={form.expectation}
              onChange={(v) => set('expectation', v)}
              options={[
                { value: 'guidance', label: 'I am seeking guidance, feedback, and clarity' },
                { value: 'placement', label: 'I am seeking referrals, job placement, or guarantees (not supported)' },
              ]}
            />
            <FieldError field="expectation" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q13 */}
          <div id="field-understandNoGuarantee">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              13. Do you understand and agree that OPT Guide does NOT provide job placement, referrals, or employment guarantees? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="understandNoGuarantee"
              value={form.understandNoGuarantee}
              onChange={(v) => set('understandNoGuarantee', v)}
              options={[
                { value: 'yes', label: 'Yes, I understand and agree' },
                { value: 'no', label: 'No' },
              ]}
            />
            <FieldError field="understandNoGuarantee" />
          </div>
        </div>

        {/* ── Section 5 ────────────────────────────────── */}
        <div className="glass-card p-8">
          <SectionHeader number={5} title="Commitment & Readiness" />

          {/* Q14 */}
          <div id="field-whyNow" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              14. Why do you believe now is the right time for this conversation? <span className="text-red-400">*</span>
            </p>
            <textarea
              className="form-input"
              rows={3}
              placeholder="What has happened recently that makes this the right moment?"
              value={form.whyNow}
              onChange={(e) => set('whyNow', e.target.value)}
            />
            <FieldError field="whyNow" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q15 */}
          <div id="field-actOnFeedback" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              15. If approved, are you prepared to act on feedback before and after the session? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="actOnFeedback"
              value={form.actOnFeedback}
              onChange={(v) => set('actOnFeedback', v)}
              options={[
                { value: 'yes', label: 'Yes' },
                { value: 'no', label: 'No' },
              ]}
            />
            <FieldError field="actOnFeedback" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q16 */}
          <div id="field-careerApproach">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              16. How would you describe your current approach to your career? <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="careerApproach"
              value={form.careerApproach}
              onChange={(v) => set('careerApproach', v)}
              options={[
                { value: 'exploratory', label: 'Exploratory' },
                { value: 'focused', label: 'Focused but still refining' },
                { value: 'intentional', label: 'Highly intentional and execution-driven' },
              ]}
            />
            <FieldError field="careerApproach" />
          </div>
        </div>

        {/* ── Section 6 ────────────────────────────────── */}
        <div className="glass-card p-8">
          <SectionHeader number={6} title="Session Preference & Acknowledgment" />

          {/* Q17 */}
          <div id="field-sessionLength" className="mb-6">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-3">
              17. Preferred session length (if approved): <span className="text-red-400">*</span>
            </p>
            <RadioGroup
              name="sessionLength"
              value={form.sessionLength}
              onChange={(v) => set('sessionLength', v)}
              options={[
                { value: '45', label: '45 minutes' },
                { value: '60', label: '60 minutes' },
                { value: 'unsure', label: 'Unsure' },
              ]}
            />
            <FieldError field="sessionLength" />
          </div>

          <div className="gold-divider my-5" />

          {/* Q18 – Final Acknowledgment */}
          <div id="field-finalAck">
            <p className="text-[14px] font-medium text-slate-950 dark:text-white mb-4">
              18. Final Acknowledgment <span className="text-red-400">*</span>
            </p>
            <div className="p-5 rounded-xl bg-[rgba(255,133,64,0.04)] border border-[rgba(255,133,64,0.15)]">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.finalAck}
                  onChange={(e) => set('finalAck', e.target.checked)}
                  className="custom-checkbox mt-0.5 flex-shrink-0"
                />
                <span className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
                  I confirm that I am currently in the United States. I understand that submitting this
                  application does not guarantee approval. I acknowledge that OPT Guide provides
                  advisory guidance only and does not guarantee employment outcomes.
                </span>
              </label>
            </div>
            <FieldError field="finalAck" />
          </div>
        </div>

        {/* Submit */}
        <div className="text-center pb-6">
          <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-[rgba(255,255,255,0.02)] border border-slate-100 dark:border-[rgba(255,133,64,0.1)] text-[12px] text-slate-800 dark:text-slate-200 transition-colors duration-300">
            <strong className="text-slate-950 dark:text-white">Next Steps:</strong> All applications are reviewed manually.
            Approved candidates will receive a calendar link and payment instructions via email.
          </div>
          <button type="submit" className="btn-primary min-w-[200px]">
            Submit Application
          </button>
          <div className="mt-4 flex items-center justify-center gap-6">
            <a
              href="https://www.linkedin.com/company/opt-guide1/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-slate-800 dark:text-slate-200 hover:text-[#ff8540] transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-slate-200 dark:text-slate-200/30">|</span>
            <a
              href="https://www.instagram.com/optguide/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-slate-800 dark:text-slate-200 hover:text-[#ff8540] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}
