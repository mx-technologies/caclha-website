import PageHeader from '@/components/PageHeader';
import SermonsList from '@/components/SermonsList';
import { getSermons } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function SermonsPage() {
  const sermons = await getSermons();

  return (
    <div>
      <PageHeader
        eyebrow="Sermons"
        title="Sermon Archive & Teachings"
        subtitle="Listen to and watch Spirit-filled messages from Christ Apostolic Church Lighthouse Assembly."
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SermonsList sermons={sermons} />
      </section>
    </div>
  );
}

