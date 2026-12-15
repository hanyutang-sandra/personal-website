import Yelp from '@/components/yelp';
import PageLayout from '@/components/page-layout';
import Seo from '@/components/seo';
import { pages } from '@/config/site';
import { projectStructuredData } from '@/lib/structured-data';

function YelpPage() {
  return (
    <>
      <Seo page={pages.yelp} structuredData={projectStructuredData(pages.yelp)} />
      <PageLayout backTo="/">
        <Yelp />
      </PageLayout>
    </>
  );
}

export default YelpPage;
