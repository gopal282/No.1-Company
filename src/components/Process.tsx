export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Free Consultation',
      desc: 'We analyze your business goals and recommend the best country and entity type.'
    },
    {
      num: '02',
      title: 'Document Collection',
      desc: 'Upload your passport and basic details through our secure, simple portal.'
    },
    {
      num: '03',
      title: 'Filing & Registration',
      desc: 'We handle all government filings, name checks, and legal paperwork.'
    },
    {
      num: '04',
      title: 'Company Approval',
      desc: 'Receive your Certificate of Incorporation and official company documents.'
    },
    {
      num: '05',
      title: 'Bank Account Setup',
      desc: 'We assist in opening your global business bank account remotely.'
    },
    {
      num: '06',
      title: 'Ongoing Compliance',
      desc: 'We manage your annual filings, taxes, and registered agent requirements.'
    }
  ];

  return (
    <section id="process" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Your Journey to Global Expansion</h2>
          <p className="text-lg text-slate-400">A simple, guided 6-step process. We do the heavy lifting while you track progress.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-8 rounded-3xl bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition-colors">
                <div className="text-5xl font-black text-slate-700 mb-6">{step.num}</div>
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-600/20">
            Start Step 01 Today
          </button>
        </div>
      </div>
    </section>
  );
}
