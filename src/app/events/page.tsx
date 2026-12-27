import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { getEvents } from '@/lib/api';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div>
      <PageHeader
        eyebrow="Events"
        title="Upcoming Events & Programs"
        subtitle="Conventions, retreats, leadership trainings, and special worship gatherings at Lighthouse Assembly."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {events.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center text-sm text-stone-500">
            No upcoming events scheduled at the moment. Join us every Sunday at 8:00 AM!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between space-y-5 hover:border-red-700/40 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 font-semibold">
                      {evt.type}
                    </span>
                    <span className="text-stone-500 font-mono flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {evt.date}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-stone-900">{evt.title}</h2>

                  <div className="space-y-1.5 text-xs text-stone-600">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-700 shrink-0" />
                      <span>{evt.location}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                      <span>{evt.registrantIds?.length || 0} registered attendees</span>
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-stone-300 hover:border-red-700 text-stone-800 hover:text-red-700 text-xs font-semibold transition-colors"
                >
                  <span>Inquire / RSVP</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

