import AboutMe from '@/components/about';
import PageLayout from '@/components/page-layout';
import Seo from '@/components/seo';
import { pages } from '@/config/site';
import { profileStructuredData } from '@/lib/structured-data';

function About() {
  return (
    <>
      <Seo page={pages.about} structuredData={profileStructuredData()} />
      <PageLayout>
        <h1 className="sr-only">About Hanyu Tang</h1>
        <AboutMe />
      </PageLayout>
    </>
  );
}

export default About;
