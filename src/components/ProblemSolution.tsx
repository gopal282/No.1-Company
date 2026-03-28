import { AlertTriangle, Clock, DollarSign, ShieldCheck } from 'lucide-react';

export default function ProblemSolution() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 tracking-tight">Expanding Globally Shouldn't Be a Nightmare</h2>
          <p className="text-lg text-slate-600">Most founders waste months navigating foreign laws, facing hidden fees, and struggling with bank rejections.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          <div className="p-8 bg-red-50/50 rounded-3xl border border-red-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
              <AlertTriangle className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Legal Confusion</h3>
            <p className="text-slate-600 leading-relaxed">One wrong form or missing document can lead to rejected applications, wasted fees, and potential blacklisting.</p>
          </div>
          <div className="p-8 bg-red-50/50 rounded-3xl border border-red-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
              <Clock className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Endless Delays</h3>
            <p className="text-slate-600 leading-relaxed">Months of waiting for approvals, tax IDs, and bank accounts while your competitors move ahead and capture market share.</p>
          </div>
          <div className="p-8 bg-red-50/50 rounded-3xl border border-red-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
              <DollarSign className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Hidden Costs</h3>
            <p className="text-slate-600 leading-relaxed">Surprise compliance fees, registered agent costs, and tax penalties that drain your capital before you even launch.</p>
          </div>
        </div>
        
        <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-16 text-white max-w-5xl mx-auto text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-600 opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-400 opacity-10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <ShieldCheck className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The No.1 Company Solution</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              We replace the chaos with a streamlined, expert-led process. From choosing the right entity to opening your global bank account, we handle it all—100% legally and transparently.
            </p>
            <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
              Get Your Free Expansion Strategy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
