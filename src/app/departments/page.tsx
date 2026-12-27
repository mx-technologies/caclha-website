import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { getDepartments } from '@/lib/api';
import { Layers, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function DepartmentsPage() {
  const departments = await getDepartments();

  return (
    <div>
      <PageHeader
        eyebrow="Departments"
        title="Ministry Departments & Service Units"
        subtitle="Discover where you can serve God and build His kingdom with your gifts at Lighthouse Assembly."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {departments.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center text-sm text-stone-500">
            Department directory is being updated.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between space-y-5 hover:border-red-700/40 transition-all"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-red-700/10 text-red-700 flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>

                  <h2 className="font-display text-xl font-bold text-stone-900">{dept.name}</h2>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {dept.description ||
                      'Serving the body of Christ with excellence, devotion, and spiritual commitment.'}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-800"
                >
                  <span>Join this department</span>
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

