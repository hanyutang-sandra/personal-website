import PageLayout from '@/components/page-layout';
import PersonalProjects from '@/components/personal';
import Seo from '@/components/seo';
import { pages } from '@/config/site';
import { projectStructuredData } from '@/lib/structured-data';

function PersonalPage() {
  return (
    <>
      <Seo page={pages.personal} structuredData={projectStructuredData(pages.personal)} />
      <PageLayout backTo="/">
        <PersonalProjects />
      </PageLayout>
    </>
  );
}

export default PersonalPage;
