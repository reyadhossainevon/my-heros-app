import React from 'react';
import logoImg from '../../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 mt-20 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
  {/* Main Content Container - This keeps the content centered while the background stretches */}
  <div className="flex flex-col md:flex-row justify-between items-start max-w-7xl mx-auto px-6 py-10 w-full">
    
    {/* Brand Section */}
    <div className="flex items-center gap-3 cursor-pointer">
      <img className="h-10 w-10" src={logoImg} alt="logo" />
      <span className="text-xl text-white font-semibold">HERO.IO</span>
    </div>

    {/* Social Links */}
    <div className="mt-6 md:mt-0">
      <h3 className="text-white font-semibold mb-4">Social Links</h3>
      <div className="flex gap-6 text-sm">
        <span className="hover:text-white cursor-pointer transition-colors">Twitter</span>
        <span className="hover:text-white cursor-pointer transition-colors">Facebook</span>
        <span className="hover:text-white cursor-pointer transition-colors">LinkedIn</span>
      </div>
    </div>

  </div>

  {/* Bottom Bar */}
  <div className="border-t border-gray-800 text-center py-4 text-sm w-full">
    © {new Date().getFullYear()} AppNest. All rights reserved.
  </div>
</footer>
    );
};

export default Footer;