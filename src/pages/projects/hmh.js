import HMH from '@/components/hmh';
import PageLayout from '@/components/page-layout';
import Seo from '@/components/seo';
import { pages } from '@/config/site';
import { projectStructuredData } from '@/lib/structured-data';

function HMHPage() {
  return (
    <>
      <Seo page={pages.hmh} structuredData={projectStructuredData(pages.hmh)} />
      <PageLayout backTo="/">
        <HMH />
      </PageLayout>
    </>
  );
}

export default HMHPage;
