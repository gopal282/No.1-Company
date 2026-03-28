import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
          >
            Take Your Business Global.<br/>
            <span className="text-blue-400">Fast, Secure, Hassle-Free.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto"
          >
            End-to-end company formation in the USA, UAE, and Australia for Indian founders. We handle the legalities, banking, and compliance so you can focus on growth.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30">
              Book Free Consultation <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2 backdrop-blur-sm">
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-6 text-sm md:text-base text-slate-400"
          >
            <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400"/> 500+ Companies Formed</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400"/> 99% Success Rate</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400"/> 10+ Years Experience</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
