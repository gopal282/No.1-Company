import { ArrowRight, PhoneCall } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-blue-600 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-blue-400 opacity-20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Ready to Take Your Business Global?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Stop letting borders limit your growth. Join 500+ successful founders who have expanded internationally with No.1 Company.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-xl flex items-center justify-center gap-2">
              Book Your Free Strategy Call <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2">
              <PhoneCall className="w-5 h-5" /> +91 98765 43210
            </button>
          </div>
          
          <p className="mt-8 text-blue-200 text-sm">
            Limited slots available for free consultations this week.
          </p>
        </div>
      </div>
    </section>
  );
}
