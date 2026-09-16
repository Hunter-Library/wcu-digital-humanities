'use client';

import { navItems } from '@/project-data/nav-items';
import Link from 'next/link';

function Footer() {
  return (
    <footer className="relative py-5 px-4 text-center overflow-hidden bg-gradient-to-br from-[#26B6A2] to-[#1a9080]">
      <div className="flex flex-row w-fit space-x-4 max-w-7xl mx-auto text-center relative z-10">
        {navItems.map((item, idx) => (
          <Link
            key={idx}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/60"
          >
            {item.label}
          </Link>
        ))}

        <Link href="" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60">
          Contact Us
        </Link>
      </div>

      <div className="mt-3 text-sm text-white/60">
        <p>© 2025 Western Carolina University Digital Humanities</p>
      </div>
    </footer>
  );
}

export default Footer;
