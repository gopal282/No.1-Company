import { ArrowRight, Building2, MapPin, Landmark } from 'lucide-react';

const services = [
  {
    id: 'usa',
    country: 'USA',
    icon: Landmark,
    title: 'USA Company Formation',
    description: 'Access the world\'s largest market with a US entity. Perfect for tech startups, e-commerce, and agencies.',
    benefits: ['LLC & C-Corp Registration', 'EIN & ITIN Procurement', 'US Bank Account Setup', 'L1/E2 Visa Support'],
    timeline: '3-5 Business Days',
    price: '$499',
    color: 'bg-blue-50 text-blue-700 border-blue-100',
    btnColor: 'bg-blue-600 hover:bg-blue-700'
  },
  {
    id: 'uae',
    country: 'UAE',
    icon: Building2,
    title: 'UAE Business Setup',
    description: 'Zero tax environment with world-class infrastructure. Ideal for consultants, traders, and crypto projects.',
    benefits: ['Mainland & Freezone Setup', 'Residence Visa Processing', 'Corporate Bank Account', 'Zero Corporate Tax Structuring'],
    timeline: '7-10 Business Days',
    price: '$1,499',
    color: 'bg-amber-50 text-amber-700 border-amber-100',
    btnColor: 'bg-amber-600 hover:bg-amber-700'
  },
  {
    id: 'australia',
    country: 'Australia',
    icon: MapPin,
    title: 'Australia Registration',
    description: 'Expand to a high-growth, stable economy. Great for service businesses, tech, and import/export.',
    benefits: ['Pty Ltd Registration', 'ABN & TFN Registration', 'Local Director Services', 'GST Registration'],
    timeline: '2-4 Business Days',
    price: '$899',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    btnColor: 'bg-emerald-600 hover:bg-emerald-700'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 tracking-tight">Choose Your Global Base</h2>
          <p className="text-lg text-slate-600">Tailored company formation packages designed for Indian founders expanding internationally.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${service.color}`}>
                <service.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-slate-900">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-6 border-t border-slate-100 mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-500 text-sm font-medium uppercase tracking-wider">Timeline</span>
                  <span className="text-slate-900 font-semibold">{service.timeline}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm font-medium uppercase tracking-wider">Starting From</span>
                  <span className="text-2xl font-bold text-slate-900">{service.price}</span>
                </div>
              </div>
              
              <button className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-colors flex items-center justify-center gap-2 ${service.btnColor}`}>
                Start {service.country} Setup <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
