import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "Do I need to visit the USA, UAE, or Australia to form a company?",
    a: "No, the entire process is 100% remote. We handle all filings, documentation, and bank account setups without you ever needing to travel."
  },
  {
    q: "How long does it take to register my company?",
    a: "Timelines vary by country. USA LLCs typically take 3-5 days. UAE Freezone setups take 7-10 days. Australia Pty Ltd takes 2-4 days. We always expedite processing where possible."
  },
  {
    q: "Can I open a business bank account from India?",
    a: "Yes! We partner with global banking platforms (like Mercury, Brex, Wio, etc.) to help you open a legitimate business bank account remotely using your new company details."
  },
  {
    q: "What documents are required to get started?",
    a: "Generally, we only need a scanned copy of your passport, a proof of address (like a utility bill or bank statement), and your proposed company names."
  },
  {
    q: "Are there any hidden fees or recurring costs?",
    a: "Our formation pricing is a flat, one-time fee. However, all companies have annual state/government renewal fees and registered agent fees, which we will clearly outline before you start."
  },
  {
    q: "Do I have to pay taxes in both India and the foreign country?",
    a: "Taxation depends on your entity structure and residency. We provide basic tax structuring guidance and connect you with international CPAs to ensure you utilize Double Taxation Avoidance Agreements (DTAA)."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          <p className="text-lg text-slate-600">Everything you need to know about expanding your business globally.</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
            >
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-bold text-slate-900 pr-8">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${openIdx === idx ? 'rotate-180' : ''}`} />
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIdx === idx ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">Still have questions?</p>
          <button className="text-blue-600 font-bold hover:underline">Chat with an expert on WhatsApp</button>
        </div>
      </div>
    </section>
  );
}
