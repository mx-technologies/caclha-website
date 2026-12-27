import PageHeader from '@/components/PageHeader';
import CellGroupsList from '@/components/CellGroupsList';
import { getCellGroups } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function CellGroupsPage() {
  const cells = await getCellGroups();

  return (
    <div>
      <PageHeader
        eyebrow="Cell Groups"
        title="Home Cell Fellowships"
        subtitle="Experience warm Christian community, prayer, and Bible study in a neighbourhood fellowship centre near you."
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <CellGroupsList cells={cells} />
      </section>
    </div>
  );
}

