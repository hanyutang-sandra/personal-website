import Link from 'next/link';
import { useRouter } from 'next/router';

function Nav({leadingAlignment, ariaLabel = 'Primary navigation'}) {
    const router = useRouter();
    const isActive = (path) => router.pathname === path;

    return (
        <nav aria-label={ariaLabel} className={`flex items-center ${leadingAlignment ? `justify-start` : `justify-end`} content-center space-x-4 sm:space-x-12 md:space-x-20 pt-4 pb-4 px-4 sm:px-8 md:px-16`}>
            <Link href="/" aria-current={isActive('/') ? 'page' : undefined} className={`poiret-one-regular text-lg font-thin leading-6 ${isActive('/') ? `text-gray-900` : `text-gray-400`} hover:text-gray-600`}>
                Projects
            </Link>
            <Link href="/about" aria-current={isActive('/about') ? 'page' : undefined} className={`poiret-one-regular text-lg font-thin leading-6 ${isActive('/about') ? `text-gray-900` : `text-gray-400`} hover:text-gray-600`}>
                About Me
            </Link>
            <a href="https://blog.hanyutang-sandra.site" target="_blank" rel="noopener noreferrer" className="poiret-one-regular text-lg font-thin leading-6 text-gray-400 hover:text-gray-600">
                Blog
            </a>
        </nav>
    )
}

export default Nav
