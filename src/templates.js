import Image from 'next/image';

/// The page header for each page
export const PageHeader = ({bgColor, src, title, alt = ''}) => (
    <div className={`${bgColor} w-full h-64 flex items-center justify-center content-center`}>
        <h1 className="sr-only">{title}</h1>
        <Image src={src} width={300} height={200} alt={alt} className="h-auto items-center justify-center content-center" />
    </div>
)

// The intro sction for each page
export const IntroSection = ({src, alt, text}) => (
    <div className="intro p-8 pt-24 pb-0 xl:pl-72 md:pl-40 sm:pl-24 xl:pr-72 md:pr-40 sm:pr-24 flex flex-col lg:flex-row items-center justify-end content-center space-y-0 lg:space-x-36">
        <Image src={src} width={300} height={300} alt={alt} className="h-auto items-center justify-center content-center hidden lg:inline" />
        <div className="text-base font-normal text-gray-900 leading-relaxed">
            {text}
        </div>
    </div>
)

/// Different levels of titles
export const HighlightsTitle = ({title}) => (
    <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
)
export const SectionTitle = ({title}) => (<h3 className="text-xl font-normal text-gray-900 pl-8 xl:pl-72 md:pl-40 sm:pl-24 pb-8">{title}</h3>)

/// Different kinds of Blocks
export const HighlightsBlock = ({children}) => (
    <div className="highlights pt-8 lg:pt-24 flex flex-col items-center justify-end content-center">{children}</div>
)
export const SingleSectionBlockDark = ({children}) => (
    <div className="bg-stone-50 w-full mt-16 pt-8 pb-8">{children}</div>
)
export const SingleSectionBlockLight = ({children}) => (
    <div className="bg-white w-full mt-16 pt-8 pb-8">{children}</div>
)
export const SingleProjectBlock = ({children}) => (
    <div className="SERP-grid flex flex-col lg:flex-row items-center justify-end content-center space-y-16 lg:space-x-36 pl-8 xl:pl-72 md:pl-40 sm:pl-24 pr-8 xl:pr-72 md:pr-40 sm:pr-24">{children}</div>
)
export const SingleProjectBlockReversed = ({children}) => (
    <div className="A11y flex flex-col lg:flex-row-reverse items-center justify-end content-center space-y-16 lg:space-x-36 lg:space-x-reverse pl-8 xl:pl-72 md:pl-40 sm:pl-24 pr-8 xl:pr-72 md:pr-40 sm:pr-24">{children}</div>
)

/// In-block components
export const BetweenProjectSpace = () => (<div className="w-full h-auto mt-16 pt-8 pb-8"/>)
export const Paragraph = ({text}) => (<div className="text-base font-light text-gray-900 leading-relaxed">{text}</div>)
export const ProjectImage = ({src, alt, width, height, className = 'w-full max-w-xl lg:w-5/12 h-auto rounded-xl shadow-sm'}) => (
    <Image src={src} width={width} height={height} sizes="(min-width: 1024px) 42vw, 100vw" alt={alt} className={className}/>
)
export const SideImgVertical = ({src, alt = ''}) => (<Image src={src} width={300} height={300} alt={alt} className="h-1/2"/>)
export const SideImgHorizontal = ({src, alt = ''}) => (<Image src={src} width={300} height={300} alt={alt} className="w-1/2"/>)
export const SideVideo = ({src, label = 'Project demonstration video'}) => (
    <video width="300" height="400" controls aria-label={label}>
        <source src={src} type="video/mp4"/>
        Your browser does not support embedded video.
    </video>
)
export const SectionFootnote = ({text}) => (<div className="pl-8 xl:pl-72 md:pl-40 sm:pl-24 pr-8 xl:pr-72 md:pr-40 sm:pr-24 pt-16 text-sm font-light text-gray-900 leading-relaxed italic">{text}</div>)
