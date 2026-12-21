import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';

function Projects() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 grid-rows-3 lg:grid-rows-2 gap-4 sm:gap-8 md:gap-16 h-auto lg:h-screen mt-0 lg:-mt-40 px-4 sm:px-8 lg:px-0">
            <Link href="/projects/ddg" className="cursor-pointer">
                <div className="ddg bg-ddg-orange flex flex-col items-center justify-center content-center min-h-[300px] sm:min-h-[400px] h-full w-full rounded-xl hover:bg-ddg-orange-light p-4">
                    <Image src="/ddg_logo.png" width="120" height="120" alt="DuckDuckGo logo" className="h-auto w-20 sm:w-28 items-center justify-center content-center"></Image>
                    <h2 className="sr-only">DuckDuckGo projects</h2>
                    <p className="pt-8 sm:pt-12 text-sm sm:text-base font-light text-center text-gray-50 px-2">
                        Highlights from my current role as Senior Software Engineer and Technical DRI (Apple Subscriptions) @ DuckDuckGo, leading subscription strategy and execution across iOS and macOS.
                    </p>
                </div>
            </Link>

            <Link href="/projects/yelp" className="cursor-pointer">
                <div className="yelp bg-yelp-red flex flex-col items-center justify-center content-center min-h-[300px] sm:min-h-[400px] h-full w-full rounded-xl hover:bg-rose-700 p-4">
                    <Image src="/yelpLogo.png" width="200" height="200" alt="Yelp logo" className="h-auto w-32 sm:w-48 items-center justify-center content-center"></Image>
                    <h2 className="sr-only">Yelp projects</h2>
                    <p className="pt-8 sm:pt-12 text-sm sm:text-base font-light text-center text-gray-50 px-2">Highlights from my role as Senior Software Engineer @ Yelp, focusing on iOS development.</p>
                </div>
            </Link>

            <Link href="/projects/hmh" className="cursor-pointer">
                <div className="capstone bg-otter-blue flex flex-col items-center justify-center content-center min-h-[300px] sm:min-h-[400px] h-full w-full rounded-xl hover:bg-blue-400 p-4">
                    <Image src="/cmu+hmh.png" width="200" height="200" alt="CMU + HMH logo" className="h-auto w-32 sm:w-48 items-center justify-center content-center"></Image>
                    <h2 className="sr-only">Carnegie Mellon and HMH projects</h2>
                    <p className="pt-6 sm:pt-6 text-sm sm:text-base font-light text-center text-gray-50 px-2">Final Capstone Project @ CMU HCII/SCS, completed with Team Otter for HMH in 2019.</p>
                </div>
            </Link>

            <Link href="/projects/personal" className='cursor-pointer'>
                <div className="personal bg-violet-400 flex flex-col items-center justify-center content-center min-h-[300px] sm:min-h-[400px] h-full w-full rounded-xl hover:bg-violet-500 p-4">
                    <Image src="/GourdyMeSimpsons.png" width="200" height="200" alt="Personal projects illustration" className="h-auto w-32 sm:w-48 items-center justify-center content-center"></Image>
                    <h2 className="sr-only">Personal projects</h2>
                    <p className="pt-6 sm:pt-6 text-sm sm:text-base font-light text-center text-gray-50 px-2">Hobby Projects I have worked on, iOS and Web based.</p>
                </div>
            </Link>
        </div>
    )
}

export default Projects
