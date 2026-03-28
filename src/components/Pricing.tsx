import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 tracking-tight">Transparent, Flat-Fee Pricing</h2>
          <p className="text-lg text-slate-600">No hidden costs. No surprise bills. Choose the package that fits your growth stage.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Basic */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Basic Setup</h3>
            <p className="text-slate-500 mb-6">Perfect for freelancers starting out.</p>
            <div className="mb-8">
              <span className="text-4xl font-black text-slate-900">$499</span>
              <span className="text-slate-500"> / one-time</span>
            </div>
            <button className="w-full py-3 rounded-xl font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors mb-8">
              Get Started
            </button>
            <ul className="space-y-4">
              {['Company Registration', 'Standard Articles of Association', 'Government Filing Fees Included', 'Digital Company Documents'].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Standard (Popular) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl relative transform lg:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Growth Package</h3>
            <p className="text-slate-400 mb-6">Everything you need to operate globally.</p>
            <div className="mb-8">
              <span className="text-4xl font-black text-white">$899</span>
              <span className="text-slate-400"> / one-time</span>
            </div>
            <button className="w-full py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors mb-8 shadow-lg shadow-blue-600/20">
              Get Started Now
            </button>
            <ul className="space-y-4">
              {['Everything in Basic', 'Tax ID (EIN/TRN/ABN) Procurement', 'Business Bank Account Assistance', '1 Year Registered Agent', 'Dedicated WhatsApp Support'].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <span className="text-slate-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Premium */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Premium Scale</h3>
            <p className="text-slate-500 mb-6">For funded startups & large operations.</p>
            <div className="mb-8">
              <span className="text-4xl font-black text-slate-900">$1,499</span>
              <span className="text-slate-500"> / one-time</span>
            </div>
            <button className="w-full py-3 rounded-xl font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors mb-8">
              Contact Sales
            </button>
            <ul className="space-y-4">
              {['Everything in Growth', 'Visa & Immigration Consultation', 'Custom Operating Agreement', 'Tax Structuring Strategy Call', 'Priority 24hr Processing'].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">Prices shown are starting estimates and may vary based on specific state/freezone selections.</p>
        </div>
      </div>
    </section>
  );
}
