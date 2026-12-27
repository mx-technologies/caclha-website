'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, HeartHandshake } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/mission-and-vision', label: 'Mission & Vision' },
  { href: '/sermons', label: 'Sermons' },
  { href: '/events', label: 'Events' },
  { href: '/cell-groups', label: 'Cell Groups' },
  { href: '/departments', label: 'Departments' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#faf9f6]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/images/caclha_logo.png"
            alt="CAC Lighthouse Assembly Logo"
            className="w-11 h-11 rounded-full object-cover ring-2 ring-red-700/20 group-hover:ring-red-700/50 transition-all"
          />
          <div className="leading-tight">
            <span className="font-display font-bold text-base sm:text-lg text-stone-900 tracking-tight block">
              CAC Lighthouse Assembly
            </span>
            <span className="text-[11px] font-medium text-red-700 italic tracking-wide block">
              ...raising a generation of praise
            </span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-red-700/10 text-red-800 font-semibold'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/give"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Give</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="xl:hidden p-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-stone-200 bg-[#faf9f6] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-red-700/10 text-red-800 font-semibold'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

