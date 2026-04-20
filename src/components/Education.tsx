import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "BCA (Bachelor of Computer Application)",
      institution: "Everest College",
      period: "2023 – Present",
      location: "Kathmandu, Nepal",
      description: "Focusing on Software Engineering, Data Structures, Algorithms, and Web Technologies."
    }
    // Add +2 if needed:
    // {
    //   degree: "+2 (Science/Management)",
    //   institution: "Your College Name",
    //   period: "2020 – 2022",
    //   location: "Kathmandu, Nepal",
    //   description: "Completed higher secondary education with focus on math and computer science."
    // }
  ];

  return (
    <section id="education" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="section-title">02. Education</h2>
          <p className="text-slate-400 text-sm">Academic foundation and learning journey</p>
        </div>

        <div className="space-y-12 relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10" />
          
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8"
            >
              <div className="absolute left-[-5px] top-1.5 w-[10px] h-[10px] bg-accent rounded-full shadow-[0_0_8px_#3B82F6]" />
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-semibold text-white tracking-tight">{item.degree}</h3>
                <div className="flex items-center gap-3">
                   <p className="text-accent text-xs font-bold uppercase tracking-wider">{item.institution}</p>
                   <span className="text-slate-600 text-[10px] uppercase font-bold tracking-widest">{item.period}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mt-4 max-w-2xl">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Subtle placeholder for secondary education if desired */}
          <div className="relative pl-8 opacity-40">
             <div className="absolute left-[-5px] top-1.5 w-[10px] h-[10px] bg-slate-600 rounded-full" />
             <h4 className="text-slate-400 text-sm font-semibold tracking-tight">+2 Science</h4>
             <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest mt-1">Graduated with Distinction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
