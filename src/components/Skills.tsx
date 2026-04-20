import { motion } from "motion/react";
import { Code, Layout, Settings, Book } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Technical Skills",
      icon: <Code size={24} />,
      skills: ["C Programming", "Java", "DSA", "HTML/CSS", "JavaScript"]
    },
    {
      title: "Tools",
      icon: <Settings size={24} />,
      skills: ["Git & GitHub", "VS Code", "Terminal"]
    },
    {
      title: "Soft Skills",
      icon: <Book size={24} />,
      skills: ["Problem Solving", "Teamwork", "Communication"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="section-title">03. Expertise</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card flex flex-col items-center text-center group hover:border-accent/40 transition-all"
            >
              <div className="p-3 bg-white/5 rounded-xl text-slate-500 group-hover:text-accent transition-colors mb-6">
                {category.icon}
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white opacity-50 mb-6">{category.title}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="skill-tag"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
