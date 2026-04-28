import React from 'react';
import { Github, Twitter, Globe, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 mt-12 border-t border-rise-neon/10">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>on</span>
            <span className="text-rise-neon font-semibold">RISE Network</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-rise-neon transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-rise-neon transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-rise-neon transition-colors">
              <Globe className="w-5 h-5" />
            </a>
          </div>
          
          <p className="text-xs text-gray-500">
            © 2026 RISE World Cup Predictions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
