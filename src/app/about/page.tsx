import PageHeader from '@/components/PageHeader';
import { Flame, BookOpen, ShieldCheck, Heart } from 'lucide-react';

const TENETS = [
  'The Divine Inspiration and supreme authority of the Holy Bible.',
  'The Unity of the Godhead: Father, Son, and Holy Spirit.',
  'Salvation by grace through faith in the Lord Jesus Christ.',
  'Water Baptism by full immersion in the name of the Trinity.',
  'The Baptism of the Holy Spirit with spiritual gifts and power.',
  'Divine Healing through prayer and absolute faith in Jesus Christ.',
  'Scriptural Holiness, moral purity, and separation from the world.',
  'The literal, imminent Second Coming of our Lord Jesus Christ.',
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About Us"
        title="Rooted in Apostolic Revival. Raising a Generation of Praise."
        subtitle="Christ Apostolic Church, Lighthouse Assembly stands in the historic heritage of Nigeria's first indigenous Pentecostal movement — built on prevailing prayer, sound doctrine, and divine healing."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed">
            <span className="text-xs font-semibold uppercase tracking-widest text-red-700">
              Our Heritage
            </span>
            <h2 className="font-display text-3xl font-bold text-stone-900">
              From the 1918 Awakening to Lighthouse Assembly
            </h2>
            <p>
              The Christ Apostolic Church (CAC) traces its roots to the 1918 Precious Stone Society
              in Ijebu-Ode, a Spirit-led prayer movement that hungered for a return to apostolic
              Christianity, scriptural holiness, and absolute trust in God.
            </p>
            <p>
              In July 1930, God ignited the historic Oke-Oye Revival in Ilesa through{' '}
              <strong className="text-stone-900">Prophet Joseph Ayo Babalola</strong>, marked by
              extraordinary healings, deliverance, and mass conversions. Formally established as the
              Christ Apostolic Church in 1941, the church has grown into a global apostolic family.
            </p>
            <p>
              <strong className="text-stone-900">Lighthouse Assembly</strong> in Ikeja, Lagos
              continues that flame — equipping believers to worship in spirit and truth, walk in
              covenant power, and shine the light of Christ across Lagos and the nations.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl border border-stone-200 bg-white space-y-2">
              <Flame className="w-6 h-6 text-red-700" />
              <h3 className="font-display text-lg font-bold text-stone-900">Prevailing Prayer</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Unceasing intercession and spiritual warfare rooted in the CAC revival tradition.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-stone-200 bg-white space-y-2">
              <BookOpen className="w-6 h-6 text-amber-600" />
              <h3 className="font-display text-lg font-bold text-stone-900">Sound Doctrine</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Uncompromised teaching of the whole counsel of God&apos;s infallible Word.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-stone-200 bg-white space-y-2">
              <ShieldCheck className="w-6 h-6 text-red-700" />
              <h3 className="font-display text-lg font-bold text-stone-900">Holiness</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                A consecrated life of integrity, modesty, and devotion to Christ.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-stone-200 bg-white space-y-2">
              <Heart className="w-6 h-6 text-amber-600" />
              <h3 className="font-display text-lg font-bold text-stone-900">Loving Family</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Caring for every soul through vibrant home cells and community outreach.
              </p>
            </div>
          </div>
        </div>

        {/* Core Tenets */}
        <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-red-700">
              What We Believe
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
              Core Doctrinal Tenets
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TENETS.map((tenet, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-stone-50 border border-stone-200/80"
              >
                <span className="w-6 h-6 rounded-full bg-red-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <p className="text-sm text-stone-700">{tenet}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

