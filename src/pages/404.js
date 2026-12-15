import Link from 'next/link';
import PageLayout from '@/components/page-layout';
import Seo from '@/components/seo';

const notFoundPage = {
  path: '/404',
  title: 'Page not found - Hanyu Tang',
  description: 'The requested page could not be found.',
};

function NotFound() {
  return (
    <>
      <Seo page={notFoundPage} noIndex />
      <PageLayout>
        <section className="min-h-[70vh] flex flex-col items-center justify-center px-8 text-center">
          <h1 className="text-4xl font-semibold text-gray-900">Page not found</h1>
          <p className="mt-4 text-gray-600">The page may have moved, or the link may be out of date.</p>
          <Link href="/" className="mt-8 underline text-sky-700 hover:text-red-700">
            View projects
          </Link>
        </section>
      </PageLayout>
    </>
  );
}

export default NotFound;
