import { motion } from "framer-motion";
import { Code2, Database, Server } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold inline-block relative">
            About Me
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-neon rounded-full"></div>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card rounded-2xl p-8 md:p-10 hover-glow-neon"
          >
            <h3 className="text-2xl font-display font-semibold mb-4 text-white">
              Passionate about building scalable systems.
            </h3>
            <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
              <p>Final-year Computer Science and Engineering student with a strong foundation in Java, Python, HTML, CSS, and JavaScript, along with hands-on experience in backend development and database management using MySQL and MongoDB. Passionate about building efficient, scalable, and user-focused software solutions. Experienced in developing optimization systems and web applications through academic projects and internship experience.</p>
              <p>
                I thrive in environments where I can solve complex logical problems and optimize 
                performance. Whether it's architecting a new microservice, designing an efficient 
                database schema, or hunting down a memory leak, I love the challenge.
              </p>
              <p>
                When I'm not writing code, you can find me reading about distributed systems, 
                exploring new open-source tools, or contributing to technical communities.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {[
              { 
                icon: <Server className="w-8 h-8 text-blue-400" />, 
                title: "Backend Focus", 
                desc: "Expertise in Node.js, Express, and system architecture." 
              },
              { 
                icon: <Database className="w-8 h-8 text-indigo-400" />, 
                title: "Data Management", 
                desc: "Proficient in SQL (PostgreSQL) and NoSQL (MongoDB)." 
              },
              { 
                icon: <Code2 className="w-8 h-8 text-cyan-400" />, 
                title: "Clean Code", 
                desc: "Committed to writing maintainable, typed (TypeScript) code." 
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 flex items-start gap-4 hover-glow-neon group"
              >
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-indigo-500/50 transition-colors">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-400">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
