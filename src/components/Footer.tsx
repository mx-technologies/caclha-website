import Link from 'next/link';
import { MapPin, Clock, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/caclha_logo.png"
              alt="CAC Lighthouse Assembly"
              className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-500/30"
            />
            <div>
              <h3 className="font-display font-bold text-lg text-white leading-tight">
                CAC Lighthouse Assembly
              </h3>
              <p className="text-xs text-amber-400 italic">...raising a generation of praise</p>
            </div>
          </div>
          <p className="text-xs text-stone-400 leading-relaxed">
            A vibrant assembly of the Christ Apostolic Church rooted in apostolic prayer, sound
            biblical teaching, holiness, and Spirit-led worship.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Explore</h4>
          <ul className="space-y-2 text-xs text-stone-400">
            <li><Link href="/about" className="hover:text-amber-400 transition-colors">About Us</Link></li>
            <li><Link href="/mission-and-vision" className="hover:text-amber-400 transition-colors">Mission &amp; Vision</Link></li>
            <li><Link href="/sermons" className="hover:text-amber-400 transition-colors">Sermon Archive</Link></li>
            <li><Link href="/events" className="hover:text-amber-400 transition-colors">Events &amp; Programs</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Connect</h4>
          <ul className="space-y-2 text-xs text-stone-400">
            <li><Link href="/cell-groups" className="hover:text-amber-400 transition-colors">Home Cell Groups</Link></li>
            <li><Link href="/departments" className="hover:text-amber-400 transition-colors">Ministry Departments</Link></li>
            <li><Link href="/give" className="hover:text-amber-400 transition-colors">Online Giving &amp; Tithes</Link></li>
            <li><Link href="/contact" className="hover:text-amber-400 transition-colors">Contact &amp; Prayer Requests</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Worship With Us</h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>12 Adeniyi Jones Avenue, Ikeja, Lagos, Nigeria</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>Sundays 8:00 AM · Wednesdays 6:00 PM</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-stone-400 shrink-0" />
              <a href="mailto:admin@caclha.org" className="hover:text-white">admin@caclha.org</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-stone-400 shrink-0" />
              <span>+234 801 234 5678</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-900 py-5 px-4 text-center text-[11px] text-stone-500">
        © {new Date().getFullYear()} Christ Apostolic Church — Lighthouse Assembly. All rights reserved.
      </div>
    </footer>
  );
}

