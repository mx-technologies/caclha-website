import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export default function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-stone-950 text-white border-b border-stone-800">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(185, 28, 28, 0.45), transparent 50%), radial-gradient(circle at 15% 85%, rgba(217, 119, 6, 0.25), transparent 45%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-4">
        <div className="flex items-center gap-1.5 text-xs text-stone-400">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-amber-400 font-medium">{eyebrow}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-stone-300 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

