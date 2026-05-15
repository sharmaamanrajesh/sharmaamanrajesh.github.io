import { personalInfo } from '../data/resumeData';

export default function Footer() {
  return (
    <footer className="border-t border-navy-600/40/50 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-600 font-mono">
          {personalInfo.name} · {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
