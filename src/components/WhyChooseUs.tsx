import { Shield, Zap, Users, FileText } from 'lucide-react';

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center max-w-7xl mx-auto">
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 tracking-tight">
              Why 500+ Indian Founders Trust No.1 Company
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              We don't just file paperwork. We act as your strategic partner for global expansion, ensuring you stay compliant, save on taxes, and scale without friction.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Lightning Fast Processing</h4>
                  <p className="text-slate-600">Our automated systems and direct government integrations mean your company is formed in days, not weeks.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">100% Legal & Compliant</h4>
                  <p className="text-slate-600">Backed by top-tier CPAs and corporate lawyers. We ensure you never face penalties or compliance issues.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Dedicated Relationship Manager</h4>
                  <p className="text-slate-600">No chatbots. You get a dedicated expert on WhatsApp and email to guide you through every step.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Transparent, Flat Pricing</h4>
                  <p className="text-slate-600">What you see is what you pay. Zero hidden fees, surprise upsells, or mandatory expensive add-ons.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-3xl p-8 text-center border border-slate-100">
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">500+</div>
                <div className="text-slate-600 font-medium">Companies Formed</div>
              </div>
              <div className="bg-slate-50 rounded-3xl p-8 text-center border border-slate-100">
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">99%</div>
                <div className="text-slate-600 font-medium">Success Rate</div>
              </div>
              <div className="bg-slate-50 rounded-3xl p-8 text-center border border-slate-100">
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">10+</div>
                <div className="text-slate-600 font-medium">Years Experience</div>
              </div>
              <div className="bg-slate-50 rounded-3xl p-8 text-center border border-slate-100">
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">24/7</div>
                <div className="text-slate-600 font-medium">Expert Support</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
