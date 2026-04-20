import { motion } from "motion/react";
import { GraduationCap, BookOpen, Target } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card flex flex-col md:flex-row gap-16 items-center p-8 md:p-12">
          <div className="md:w-1/2">
            <h2 className="section-title">01. About Me</h2>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-6">
              Pursuing a Bachelor of Computer Application at Everest College, I focus on building robust software solutions. Passionate about programming, algorithms and full-stack development, aiming to contribute to real-world impact.
            </p>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-10">
              I enjoy building projects that improve my skills and solve real-world problems. My goal is to become a skilled software developer and contribute to innovative projects.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <h4 className="text-white text-[11px] font-bold uppercase tracking-wider opacity-50">Career Goal</h4>
                <p className="text-sm font-medium text-slate-400 leading-relaxed">Software Developer & Architect</p>
              </div>
              <div className="space-y-1">
                <h4 className="text-white text-[11px] font-bold uppercase tracking-wider opacity-50">Focus</h4>
                <p className="text-sm font-medium text-slate-400 leading-relaxed">Web Engineering & DSA</p>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 w-full grid grid-cols-2 gap-4">
             <div className="space-y-4">
                <div className="aspect-square rounded-xl overflow-hidden border border-white/5">
                  <img src="https://picsum.photos/seed/code/400/400" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-[4/5] rounded-xl bg-blue-600/10 border border-blue-500/20 p-6 flex flex-col justify-end">
                   <h3 className="text-2xl font-bold text-white mb-2">3+</h3>
                   <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest">Projects</p>
                </div>
             </div>
             <div className="space-y-4 pt-8">
                <div className="aspect-[4/5] rounded-xl bg-surface border border-border p-6 flex flex-col justify-end">
                   <GraduationCap className="accent-text mb-4" size={24} />
                   <h3 className="text-xl font-bold text-white mb-2">BCA</h3>
                   <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Student</p>
                </div>
                <div className="aspect-square rounded-xl overflow-hidden border border-white/5">
                  <img src="https://picsum.photos/seed/tech/400/400" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
