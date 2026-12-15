import Link from 'next/link';
import Nav from '@/components/nav';

function BackLink({ href }) {
  return (
    <Link
      href={href}
      aria-label="Back to projects"
      className="pl-4 sm:pl-8 cursor-pointer text-gray-800 hover:text-gray-500 p-2 -m-2"
    >
      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 sm:w-6 sm:h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
      </svg>
    </Link>
  );
}

function PageLayout({ children, backTo, mainClassName = '' }) {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-gray-900 focus:shadow-md">
        Skip to content
      </a>
      <header className={`bg-white fixed top-0 z-50 h-16 w-dvw drop-shadow-md flex flex-row items-center ${backTo ? 'justify-between' : 'justify-end'} content-center`}>
        {backTo ? <BackLink href={backTo} /> : null}
        <Nav />
      </header>

      <main id="main-content" className={`h-auto w-full pt-16 bg-white bg-center ${mainClassName}`}>
        {children}
      </main>

      <footer className="bg-white opacity-75">
        <Nav leadingAlignment ariaLabel="Footer navigation" />
      </footer>
    </>
  );
}

export default PageLayout;
