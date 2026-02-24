import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const TIMELINE = [
  {
    type: "experience",
    title: "Backend Developer Intern",
    organization: "Tech Innovators Inc.",
    date: "Jun 2023 - Present",
    description: "Designed and implemented RESTful APIs using Node.js and Express. Optimized database queries reducing load times by 30%. Participated in daily stand-ups and agile development cycles."
  },
  {
    type: "education",
    title: "B.Tech in Computer Science",
    organization: "Anna University, Chennai",
    date: "2020 - 2024",
    description: "Focusing on Data Structures, Algorithms, Database Management Systems, and Software Engineering. Maintained a CGPA of 8.5/10."
  },
  {
    type: "education",
    title: "Higher Secondary Education",
    organization: "State Board School",
    date: "2018 - 2020",
    description: "Computer Science stream. Graduated with 92% aggregate."
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold inline-block relative">
            Experience & Education
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-neon rounded-full"></div>
          </h2>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Icon marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-950 bg-slate-800 group-hover:bg-indigo-500 group-hover:border-indigo-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-300 z-10">
                {item.type === "experience" ? (
                  <Briefcase className="w-4 h-4 text-white" />
                ) : (
                  <GraduationCap className="w-4 h-4 text-white" />
                )}
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card rounded-2xl p-6 hover-glow-neon">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-white text-lg">{item.title}</h3>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </div>
                </div>
                <div className="text-slate-300 font-medium mb-3">{item.organization}</div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
