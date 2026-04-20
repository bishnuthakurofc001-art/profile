import { motion } from "motion/react";
import { Github, ExternalLink, Code2 } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Student Management System",
      description: "A comprehensive system to manage student records, including features for adding, deleting, and searching students. Built with a focus on data organization.",
      tech: ["C", "Java", "DSA"],
      github: "#",
      demo: "#",
      image: "https://picsum.photos/seed/management/800/600"
    },
    {
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built to showcase personal achievements, projects, and educational background with smooth animations.",
      tech: ["React", "Tailwind CSS", "Motion"],
      github: "#",
      demo: "#",
      image: "https://picsum.photos/seed/portfolio/800/600"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="section-title">04. Recent Projects</h2>
            <p className="text-slate-400 text-sm max-w-xl">A selection of my recent work and academic projects demonstrating my problem-solving abilities.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card group hover:border-accent/40 transition-all p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-2 bg-blue-600/20 rounded-lg text-accent">
                  <Code2 size={20} />
                </div>
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest">{index === 0 ? '2024' : '2025'}</span>
              </div>
              <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors tracking-tight">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mt-4 mb-8">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 ml-auto">
                  <a href={project.github} className="text-slate-500 hover:text-white transition-colors"><Github size={16} /></a>
                  <a href={project.demo} className="text-slate-500 hover:text-white transition-colors"><ExternalLink size={16} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
