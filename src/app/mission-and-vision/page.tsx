import PageHeader from '@/components/PageHeader';
import { Compass, Target, Flame, BookOpen, HeartHandshake, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Flame,
    title: 'Fervent Prayer & Revival',
    desc: 'To sustain an altar of unceasing prayer where lives are transformed, chains are broken, and divine healing is manifest.',
  },
  {
    icon: BookOpen,
    title: 'Biblical Discipleship',
    desc: 'To ground every believer in the infallible Word of God through Sunday School, Bible Study, and Home Cell fellowships.',
  },
  {
    icon: Sparkles,
    title: 'A Generation of Praise',
    desc: 'To raise worshippers who glorify God in spirit, truth, and daily righteous living across every sphere of society.',
  },
  {
    icon: HeartHandshake,
    title: 'Holistic Empowerment',
    desc: 'To demonstrate the love of Christ through community welfare, youth mentorship, and Kingdom stewardship.',
  },
];

export default function MissionAndVisionPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Mission & Vision"
        title="Our Apostolic Mandate"
        subtitle="Propagating the Gospel of Jesus Christ in the power of the Holy Spirit and establishing believers in scriptural holiness."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-stone-950 text-white p-8 sm:p-10 space-y-4 border border-stone-800">
            <div className="w-11 h-11 rounded-2xl bg-red-700/20 border border-red-500/30 flex items-center justify-center text-amber-400">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 block">
              Our Vision
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Light to the Nations
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              To propagate the Gospel of Jesus Christ worldwide through the power of the Holy
              Spirit, turning people from darkness to light, and establishing them in scriptural
              holiness, righteousness, and absolute faith in God — raising a generation of praise.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 sm:p-10 space-y-4 border border-stone-200">
            <div className="w-11 h-11 rounded-2xl bg-red-700/10 flex items-center justify-center text-red-700">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-red-700 block">
              Our Mission
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
              Equipping the Saints
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              To preach salvation through Jesus Christ to all people, champion fervent prayer and
              obedience to Scripture, manifest the dynamic power of the Holy Spirit through signs
              and divine healing, and build strong families and communities for Christ.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Four Pillars of Lighthouse Assembly
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3"
                >
                  <Icon className="w-6 h-6 text-red-700" />
                  <h3 className="font-display text-lg font-bold text-stone-900">{p.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

