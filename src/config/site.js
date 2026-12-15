export const SITE_URL = 'https://hanyutang-sandra.site';

export const site = {
  name: 'Hanyu Tang',
  email: 'hanyutang.sandra@gmail.com',
  image: '/GourdyMe.JPG',
  linkedIn: 'https://www.linkedin.com/in/hanyutang-sandra/',
  github: 'https://github.com/hanyutang-sandra',
  blog: 'https://blog.hanyutang-sandra.site',
};

export const pages = {
  home: {
    path: '/',
    title: 'Hanyu Tang - Software Engineer Portfolio',
    description: 'Portfolio of Hanyu Tang, a senior software engineer building privacy-focused, consumer, and cross-platform products at DuckDuckGo and previously Yelp.',
  },
  about: {
    path: '/about',
    title: 'About Hanyu Tang',
    description: 'Learn about Hanyu Tang, a senior software engineer with experience in iOS, cross-platform product development, and technical leadership.',
  },
  ddg: {
    path: '/projects/ddg',
    title: 'DuckDuckGo Projects - Hanyu Tang',
    description: 'A DuckDuckGo case study by Hanyu Tang covering privacy-preserving instrumentation and cross-platform product development.',
    organization: 'DuckDuckGo',
  },
  yelp: {
    path: '/projects/yelp',
    title: 'Yelp Projects - Hanyu Tang',
    description: 'Yelp case studies by Hanyu Tang covering iOS product features, accessibility, platform performance, and observability.',
    organization: 'Yelp',
  },
  hmh: {
    path: '/projects/hmh',
    title: 'CMU and HMH Projects - Hanyu Tang',
    description: 'A Carnegie Mellon capstone case study by Hanyu Tang about an interactive language-learning system created with Team Otter for HMH.',
    organization: 'Houghton Mifflin Harcourt',
  },
  personal: {
    path: '/projects/personal',
    title: 'Personal Projects - Hanyu Tang',
    description: 'Selected web and software projects created by Hanyu Tang.',
  },
};

export const projects = [pages.ddg, pages.yelp, pages.hmh, pages.personal];

export function absoluteUrl(path = '/') {
  return new URL(path, SITE_URL).toString();
}
