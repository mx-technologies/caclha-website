'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CellGroupItem } from '@/lib/api';
import { Search, MapPin, Clock, ArrowRight } from 'lucide-react';

export default function CellGroupsList({ cells }: { cells: CellGroupItem[] }) {
  const [search, setSearch] = useState('');

  const filtered = cells.filter((c) => {
    const q = search.toLowerCase().trim();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      (c.location && c.location.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-8">
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by centre name or Lagos neighbourhood..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-stone-300 bg-white pl-10 pr-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-red-700"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center text-sm text-stone-500">
          No fellowship centres match your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cell) => (
            <div
              key={cell.id}
              className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between space-y-5 hover:border-red-700/40 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 font-semibold">
                    Home Cell
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-stone-900">{cell.name}</h2>

                <div className="space-y-1.5 text-xs text-stone-600">
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-red-700 shrink-0 mt-0.5" />
                    <span>{cell.location || 'Ikeja, Lagos'}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{cell.meetingDay || 'Wednesdays 6:00 PM'}</span>
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-800"
              >
                <span>Connect with this cell</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
