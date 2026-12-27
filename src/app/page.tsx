import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  PlayCircle,
  Users,
  Layers,
  HeartHandshake,
  Flame,
  ExternalLink,
} from 'lucide-react';
import { getSermons, getEvents, getCellGroups, getDepartments } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [sermons, events, cells, departments] = await Promise.all([
    getSermons(),
    getEvents(),
    getCellGroups(),
    getDepartments(),
  ]);

  const featuredSermons = sermons.slice(0, 3);
  const upcomingEvents = events.slice(0, 3);

  return (
    <div>
      {/* Hero Section with HD Video & Smooth Entrance Animations */}
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105 pointer-events-none"
        >
          <source
            src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(120deg, rgba(12, 10, 9, 0.88) 15%, rgba(127, 29, 29, 0.68) 65%, rgba(12, 10, 9, 0.85) 100%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-700/25 border border-red-500/35 text-amber-300 text-xs font-medium backdrop-blur-xs">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Christ Apostolic Church · 12 Adeniyi Jones, Ikeja, Lagos</span>
            </div>

            <h1 className="animate-fade-up-1 font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-white">
              Raising a Generation of{' '}
              <span className="text-amber-400 italic">Praise</span> &amp; Apostolic Power.
            </h1>

            <p className="animate-fade-up-2 text-base sm:text-lg text-stone-200 max-w-2xl leading-relaxed">
              Welcome to Christ Apostolic Church, Lighthouse Assembly — pastored by{' '}
              <strong className="text-white font-semibold">Pastor Abraham Ekebafe</strong>. We are
              a prayer-driven family rooted in Scripture, holiness, and the transforming power of
              the Holy Spirit.
            </p>

            <div className="animate-fade-up-3 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold shadow-lg transition-all hover:scale-[1.02] active:scale-95"
              >
                <span>Plan Your Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/sermons"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-stone-600 hover:border-amber-400/60 bg-stone-900/70 backdrop-blur-xs text-white text-sm font-semibold transition-all hover:scale-[1.02]"
              >
                <PlayCircle className="w-4 h-4 text-amber-400" />
                <span>Listen to Sermons</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 animate-fade-up-2">
            <div className="animate-float-slow rounded-3xl border border-stone-700/70 bg-stone-900/75 backdrop-blur-md p-8 space-y-6 shadow-2xl">
              <div className="flex items-center gap-4">
                <img
                  src="/images/caclha_logo.png"
                  alt="CAC Lighthouse Assembly"
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-amber-400/40"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Weekly Worship
                  </p>
                  <h2 className="font-display text-xl font-bold text-white">
                    Join Us This Week
                  </h2>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-2xl bg-stone-950/70 border border-stone-800 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Sunday Worship Service</p>
                    <p className="text-xs text-stone-400 mt-0.5">Every Sunday at 8:00 AM WAT</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-stone-950/70 border border-stone-800 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Midweek Bible Study &amp; Prayer</p>
                    <p className="text-xs text-stone-400 mt-0.5">Every Wednesday at 6:00 PM WAT</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-stone-950/70 border border-stone-800 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Lighthouse Sanctuary</p>
                    <p className="text-xs text-stone-400 mt-0.5">
                      12 Adeniyi Jones Avenue, Ikeja, Lagos
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Impact Strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold text-red-800">{cells.length || 12}+</p>
            <p className="text-xs font-medium text-stone-600">Home Cell Fellowships across Lagos</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold text-red-800">{departments.length || 6}+</p>
            <p className="text-xs font-medium text-stone-600">Active Ministry Departments</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold text-red-800">{sermons.length || 6}+</p>
            <p className="text-xs font-medium text-stone-600">Published Sermon Messages</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold text-red-800">1918</p>
            <p className="text-xs font-medium text-stone-600">Apostolic Heritage &amp; Revival Roots</p>
          </div>
        </div>
      </section>

      {/* Latest Sermons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-red-700">
              The Word of God
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
              Recent Sermons
            </h2>
          </div>
          <Link
            href="/sermons"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800"
          >
            <span>Explore all messages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredSermons.length === 0 ? (
            <div className="md:col-span-3 p-10 rounded-2xl border border-stone-200 bg-white text-center text-sm text-stone-500">
              New messages are being uploaded. Check back shortly.
            </div>
          ) : (
            featuredSermons.map((sermon) => (
              <div
                key={sermon.id}
                className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between space-y-5 hover:border-red-700/40 hover:shadow-md transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-red-700/10 text-red-800 font-semibold">
                      {sermon.series || 'Sunday Word'}
                    </span>
                    <span className="text-stone-500 font-mono">{sermon.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-stone-900 leading-snug">
                    {sermon.title}
                  </h3>
                  <p className="text-xs text-stone-600">
                    Preached by <strong className="text-stone-800">{sermon.preacher}</strong> ·{' '}
                    {sermon.date}
                  </p>
                </div>

                {sermon.link ? (
                  <a
                    href={sermon.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-800"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Watch / Listen</span>
                  </a>
                ) : (
                  <Link
                    href="/sermons"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-red-700"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>View in Archive</span>
                  </Link>
                )}
              </div>
            ))
          )}
        </div>
      </section>

      {/* Upcoming Events & Connect */}
      <section className="bg-stone-100/80 border-y border-stone-200 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                Gatherings &amp; Programs
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800"
            >
              <span>View full calendar</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.id}
                className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 font-semibold">
                    {evt.type}
                  </span>
                  <span className="text-stone-500 font-mono flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {evt.date}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-stone-900">{evt.title}</h3>
                <p className="text-xs text-stone-600 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-700" />
                  <span>{evt.location}</span>
                </p>
              </div>
            ))}
          </div>

          {/* 3 Pathways */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <Link
              href="/cell-groups"
              className="group rounded-2xl border border-stone-200 bg-white p-6 space-y-3 hover:border-red-700/40 transition-all"
            >
              <Users className="w-6 h-6 text-red-700" />
              <h3 className="font-display text-lg font-bold text-stone-900 group-hover:text-red-700">
                Join a Cell Group
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Grow in fellowship, prayer, and Bible study in a home cell centre near you across
                Lagos.
              </p>
            </Link>

            <Link
              href="/departments"
              className="group rounded-2xl border border-stone-200 bg-white p-6 space-y-3 hover:border-red-700/40 transition-all"
            >
              <Layers className="w-6 h-6 text-amber-600" />
              <h3 className="font-display text-lg font-bold text-stone-900 group-hover:text-red-700">
                Serve in a Department
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Use your gifts in Choir, Ushering, Media, Evangelism, Children&apos;s Ministry, and
                more.
              </p>
            </Link>

            <Link
              href="/give"
              className="group rounded-2xl border border-stone-200 bg-stone-950 text-white p-6 space-y-3 hover:bg-stone-900 transition-all"
            >
              <HeartHandshake className="w-6 h-6 text-amber-400" />
              <h3 className="font-display text-lg font-bold text-white">Partner &amp; Give</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Support the work of the Gospel through tithes, offerings, and kingdom seeds.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
