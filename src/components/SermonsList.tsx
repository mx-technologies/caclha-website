'use client';

import React, { useState } from 'react';
import { SermonItem } from '@/lib/api';
import { Search, ExternalLink, Clock, Calendar, BookOpen } from 'lucide-react';

export default function SermonsList({ sermons }: { sermons: SermonItem[] }) {
  const [search, setSearch] = useState('');
  const [seriesFilter, setSeriesFilter] = useState('all');

  const seriesOptions = Array.from(
    new Set(sermons.map((s) => s.series).filter(Boolean) as string[]),
  );

  const filtered = sermons.filter((s) => {
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.preacher.toLowerCase().includes(q) ||
      (s.series && s.series.toLowerCase().includes(q));
    const matchesSeries = seriesFilter === 'all' || s.series === seriesFilter;
    return matchesSearch && matchesSeries;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, preacher, or series..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-white pl-10 pr-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-red-700"
          />
        </div>

        <select
          value={seriesFilter}
          onChange={(e) => setSeriesFilter(e.target.value)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-red-700"
        >
          <option value="all">All Series</option>
          {seriesOptions.map((series) => (
            <option key={series} value={series}>
              {series}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-stone-400 mx-auto" />
          <p className="text-sm font-medium text-stone-700">No sermons match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s) => (
            <article
              key={s.id}
              className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between space-y-5 hover:border-red-700/40 hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-red-700/10 text-red-800 font-semibold">
                    {s.series || 'Sunday Message'}
                  </span>
                  <span className="text-stone-500 font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {s.duration}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-stone-900 leading-snug">
                  {s.title}
                </h2>

                <div className="text-xs text-stone-600 space-y-1">
                  <p>
                    Preacher: <strong className="text-stone-800">{s.preacher}</strong>
                  </p>
                  <p className="flex items-center gap-1 text-stone-500 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{s.date}</span>
                  </p>
                </div>
              </div>

              {s.link ? (
                <a
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Watch / Listen to Sermon</span>
                </a>
              ) : (
                <div className="py-2.5 px-4 rounded-xl bg-stone-100 text-stone-500 text-xs font-medium text-center">
                  Audio / Video link coming soon
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

