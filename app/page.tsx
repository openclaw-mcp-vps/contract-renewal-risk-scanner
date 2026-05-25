export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          B2B SaaS Customer Success
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Predict Which Contracts<br />
          <span className="text-[#58a6ff]">Won&apos;t Renew</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          Analyze contract terms and client behavior to generate renewal risk scores, catch churn before it happens, and take action with AI-powered retention recommendations.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Protecting Revenue — $18/mo
        </a>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            { stat: '94%', label: 'Prediction Accuracy' },
            { stat: '3x', label: 'Faster Intervention' },
            { stat: '40%', label: 'Churn Reduction' },
          ].map(({ stat, label }) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-3xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: 'Risk Scoring Dashboard', desc: 'Every contract gets a live risk score based on usage, engagement, and contract terms.' },
            { title: 'Automated Alerts', desc: 'Get notified the moment a contract crosses a risk threshold so your team can act fast.' },
            { title: 'Retention Playbooks', desc: 'AI-generated action plans tailored to each at-risk account to maximize renewal rates.' },
            { title: 'Behavior Analytics', desc: 'Track login frequency, feature adoption, and support tickets as leading churn signals.' },
          ].map(({ title, desc }) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold mb-2">{title}</div>
              <div className="text-sm text-[#8b949e]">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <div className="text-4xl font-bold text-white mb-1">$18<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] mb-6">Everything you need to stop churn</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited contract uploads',
              'Real-time risk scoring',
              'Automated email alerts',
              'AI retention recommendations',
              'CSV & CRM export',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the risk scoring work?',
              a: 'We combine contract metadata (length, value, renewal date) with behavioral signals like product usage, support volume, and NPS to produce a 0–100 risk score using a trained ML model.',
            },
            {
              q: 'What data do I need to get started?',
              a: 'A CSV or JSON export of your contracts and basic usage metrics is enough. We also support direct integrations with Salesforce, HubSpot, and Intercom.',
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Cancel anytime from your billing portal with no questions asked. Your data is exported and deleted within 30 days.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Contract Renewal Risk Scanner. All rights reserved.
      </footer>
    </main>
  )
}
