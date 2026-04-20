import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div>
            <a href="#" className="text-xl font-bold text-white tracking-tight">Bishnu<span className="accent-text">.</span></a>
            <p className="text-slate-500 mt-3 max-w-xs text-[11px] font-bold uppercase tracking-widest leading-relaxed">
              BCA Student & Aspiring Software Developer building meaningful digital experiences.
            </p>
          </div>
          
          <div className="flex gap-12">
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">Sections</h4>
              {['About', 'Education', 'Projects'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-slate-400 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">{link}</a>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">Connect</h4>
              {['GitHub', 'LinkedIn', 'Email'].map(social => (
                <a key={social} href="#" className="text-slate-400 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-widest">{social}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
          <p>© {currentYear} Bishnu Thakur • Professional Portfolio</p>
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
             <span>Available for Internships</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
