import { motion } from "motion/react";
import { ArrowRight, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 md:px-12 lg:px-24 pt-32">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div>
            <div className="w-16 h-16 gradient-blue rounded-2xl mb-8 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-900/20">BT</div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 font-bold tracking-[0.2em] uppercase text-[10px] mb-4"
            >
              BCA Student at Everest College
            </motion.p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-[1.1] text-white">
              Bishnu Kumar<br/> <span className="accent-text">Thakur</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base mb-10 max-w-md leading-relaxed">
              I build simple, efficient, and user-friendly applications with a focus on problem-solving and modern web standards.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-900/20"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/resume.pdf"
              target="_blank"
              className="border border-white/10 hover:bg-white/5 text-white px-8 py-3 rounded-full text-sm font-semibold transition-all flex items-center gap-2"
            >
              Resume <FileText size={16} />
            </motion.a>
          </div>

          <div className="pt-8 space-y-4">
            <div className="flex items-center gap-3 text-[10px] text-slate-500 font-bold tracking-widest uppercase">
              <span className="w-10 h-[1px] bg-white/10"></span>
              <span>Kathmandu, Nepal</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="glass-card p-4 aspect-[4/5] relative group overflow-hidden border-white/5">
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent pointer-events-none" />
             <img 
               src="https://picsum.photos/seed/bishnu/800/1000" 
               alt="Bishnu Kumar Thakur"
               className="w-full h-full object-cover rounded-[8px] opacity-80 group-hover:opacity-100 transition-opacity duration-700"
               referrerPolicy="no-referrer"
             />
             <div className="absolute top-8 right-8 nav-dot active" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
