import DDG from '@/components/ddg';
import PageLayout from '@/components/page-layout';
import Seo from '@/components/seo';
import { pages } from '@/config/site';
import { projectStructuredData } from '@/lib/structured-data';

function DDGPage() {
  return (
    <>
      <Seo page={pages.ddg} structuredData={projectStructuredData(pages.ddg)} />
      <PageLayout backTo="/">
        <DDG />
      </PageLayout>
    </>
  );
}

export default DDGPage;
