'use client';

import { navItems } from '@/project-data/nav-items';
import Link from 'next/link';

function Footer() {
  return (
    <footer className="relative py-5 px-4 text-center overflow-hidden bg-gradient-to-br from-[#26B6A2] to-[#1a9080]">
      <div className="flex md:flex-row flex-col space-y-1 md:space-y-0 w-fit md:space-x-4 mx-auto text-center relative z-10">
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

        <Link
          href="https://forms.microsoft.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-white/60"
        >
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
