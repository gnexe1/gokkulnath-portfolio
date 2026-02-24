import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Download } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-start space-y-6"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-indigo-500/30 text-sm font-medium text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              Available for Entry-Level Opportunities
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Hi, I'm <br />
                <span className="text-gradient-neon">Gokkulnath S</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 font-medium">
                Software Engineer | Software Developer <br className="hidden sm:block"/>
                <span className="text-slate-400 text-lg md:text-xl">Computer Science Student</span>
              </p>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <MapPin className="w-5 h-5 text-blue-400" />
              <span>Chennai, Tamil Nadu, India</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a 
                href="#projects" 
                className="px-6 py-3 rounded-xl bg-gradient-neon text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                View Projects
              </a>
              <a 
                href="#" 
                className="px-6 py-3 rounded-xl glass-card text-white font-semibold hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>

            <div className="flex items-center gap-5 pt-8">
              {[
                { icon: <Github className="w-6 h-6" />, href: "#", label: "GitHub" },
                { icon: <Linkedin className="w-6 h-6" />, href: "#", label: "LinkedIn" },
                { icon: <Mail className="w-6 h-6" />, href: "#contact", label: "Email" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-indigo-500 hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all duration-300 hover:-translate-y-1"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Visual / Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
            className="relative mx-auto w-full max-w-sm lg:max-w-md"
          >
            {/* Animated floating particles around the card */}
            <motion.div 
              animate={{ y: [0, -20, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 blur-2xl opacity-40 z-0"
            />
            <motion.div 
              animate={{ y: [0, 20, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 blur-2xl opacity-30 z-0"
            />

            <div className="relative z-10 aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-blue-500/20 via-indigo-500/20 to-cyan-500/20">
              <div className="w-full h-full rounded-[22px] bg-slate-950/80 backdrop-blur-xl border border-white/5 flex items-center justify-center relative overflow-hidden group">
                
                {/* Inner hover glow effect */}
                <div className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                
                <div className="text-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                    className="w-32 h-32 mx-auto rounded-full bg-slate-900 border-2 border-indigo-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.3)] mb-6"
                  >
                    <span className="text-5xl font-display font-bold text-gradient-neon">GS</span>
                  </motion.div>
                  <div className="space-y-2">
                    <div className="h-2 w-24 mx-auto rounded-full bg-slate-800"></div>
                    <div className="h-2 w-32 mx-auto rounded-full bg-slate-800"></div>
                    <div className="h-2 w-16 mx-auto rounded-full bg-slate-800"></div>
                  </div>
                  
                  {/* Decorative code snippet floating in card */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/50 border border-white/5 text-left font-mono text-xs text-slate-400">
                    <p><span className="text-pink-400">const</span> <span className="text-blue-400">developer</span> = {'{'}</p>
                    <p className="pl-4">name: <span className="text-amber-300">'Gokkulnath'</span>,</p>
                    <p className="pl-4">passion: <span className="text-amber-300">'developer'</span></p>
                    <p>{'}'};</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
