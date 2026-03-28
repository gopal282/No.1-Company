import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Founder, TechFlow SaaS",
      content: "I was dreading the US LLC formation process from India. No.1 Company handled everything from the EIN to the Mercury bank account in just 6 days. Incredible service.",
      rating: 5
    },
    {
      name: "Priya Desai",
      role: "E-commerce Entrepreneur",
      content: "Setting up in Dubai Freezone seemed complex with so many options. The team guided me to the exact license I needed and saved me thousands in setup costs.",
      rating: 5
    },
    {
      name: "Amit Patel",
      role: "IT Consultant",
      content: "Registered my Australian Pty Ltd company smoothly. The transparent pricing is real—no hidden fees, and my dedicated manager was always available on WhatsApp.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 tracking-tight">Don't Just Take Our Word For It</h2>
          <p className="text-lg text-slate-600">Hear from Indian founders who successfully expanded their businesses globally with us.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-8 text-lg leading-relaxed">"{t.content}"</p>
              <div>
                <div className="font-bold text-slate-900">{t.name}</div>
                <div className="text-slate-500 text-sm">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
