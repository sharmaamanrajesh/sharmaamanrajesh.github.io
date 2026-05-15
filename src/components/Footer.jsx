import { personalInfo } from '../data/resumeData';
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-dark-600 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <p className="text-gray-600 text-sm font-mono">
          <span className="text-primary">{'>'}</span> Built with React & Framer
          Motion
        </p>

        {/* Center */}
        <p className="text-gray-600 text-xs font-mono">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights
          reserved.
        </p>

        {/* Right — social icons */}
        <div className="flex gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-primary transition-colors"
            aria-label="LeetCode"
          >
            <FiCode size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
