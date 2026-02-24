import { motion } from "framer-motion";
import { Github, ExternalLink, Code } from "lucide-react";

const PROJECTS = [
  {
    title: "E-Commerce Microservices API",
    description: "A robust backend architecture for an e-commerce platform using microservices. Includes user authentication, product catalog, inventory management, and order processing.",
    tags: ["Node.js", "Express", "PostgreSQL", "Docker", "Redis", "Jest"],
    github: "#",
    live: "#",
  },
  {
    title: "Real-time Collaboration Workspace",
    description: "WebSocket-based application allowing multiple users to edit documents and whiteboards simultaneously with conflict resolution and presence indicators.",
    tags: ["React", "TypeScript", "Socket.io", "MongoDB", "Express"],
    github: "#",
    live: "#",
  },
  {
    title: "DevOps Pipeline Dashboard",
    description: "A centralized dashboard to monitor CI/CD pipelines, container health, and server metrics. Integrates with GitHub Actions and AWS CloudWatch APIs.",
    tags: ["Next.js", "TailwindCSS", "AWS SDK", "React Query"],
    github: "#",
    live: "#",
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold inline-block relative">
            Featured Projects
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-neon rounded-full"></div>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-2 transition-all duration-300 group hover:shadow-[0_0_25px_rgba(99,102,241,0.2)] hover:border-indigo-500/50"
            >
              {/* Decorative top border */}
              <div className="h-1 w-full bg-gradient-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-xl bg-slate-900 text-indigo-400">
                    <Code className="w-6 h-6" />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} className="text-slate-400 hover:text-white transition-colors" aria-label="GitHub Repository">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.live} className="text-slate-400 hover:text-cyan-400 transition-colors" aria-label="Live Demo">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 mb-6 flex-1 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-800">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium text-slate-300 bg-slate-900 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#" 
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card text-white font-semibold hover:border-indigo-500/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </a>
        </div>

      </div>
    </section>
  );
}
