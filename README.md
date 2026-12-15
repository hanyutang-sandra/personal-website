# Hanyu Tang's portfolio

A statically exported portfolio built with Next.js and Tailwind CSS and deployed to GitHub Pages.

## Local development

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Run the production build and security check before opening a pull request:

```bash
npm run check
```

## Site structure

- Page routes live in `src/pages`.
- Shared page metadata lives in `src/config/site.js`.
- Reusable layouts and UI live in `src/components` and `src/templates.js`.
- Long-form portfolio copy lives in `src/contents`.
- Search and agent discovery files live in `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`.
