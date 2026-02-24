import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 border-t border-slate-800/50 bg-slate-950/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 text-slate-400">
          <Terminal className="w-4 h-4 text-indigo-400" />
          <span className="font-display font-semibold text-sm">
            Gokkulnath<span className="text-indigo-400">.dev</span>
          </span>
        </div>
        
        <p className="text-sm text-slate-500 text-center md:text-left">
          © {new Date().getFullYear()} Gokkulnath S. All rights reserved.
        </p>
        
        <p className="text-sm text-slate-500 flex items-center gap-1">
          Built with <span className="text-blue-400">React</span> & <span className="text-cyan-400">Tailwind</span>
        </p>

      </div>
    </footer>
  );
}
