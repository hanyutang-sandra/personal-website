import Image from 'next/image';
import Intro from '@/components/intro';
import PageLayout from '@/components/page-layout';
import Projects from '@/components/projects';
import Seo from '@/components/seo';
import { pages } from '@/config/site';
import { homeStructuredData } from '@/lib/structured-data';

function Home() {
  return (
    <>
      <Seo page={pages.home} structuredData={homeStructuredData()} />
      <PageLayout mainClassName="pl-4 pr-4 sm:pl-8 sm:pr-8 lg:pl-16 lg:pr-16 pb-8">
        <div aria-hidden="true" className="absolute top-16 left-0 right-0 h-screen w-full">
          <Image
            src="/backdrop.png"
            fill
            sizes="100vw"
            alt=""
            loading="eager"
            className="object-cover"
          />
        </div>
        <div className="z-10 relative">
          <Intro />
          <Projects />
        </div>
      </PageLayout>
    </>
  );
}

export default Home;
