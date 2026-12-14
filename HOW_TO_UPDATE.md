# How to Update This Portfolio

The home page is only your profile and contact links. Projects, Writeups, About, Resume, and Credentials each have their own page. The Credentials page lists certifications first, followed by competitions and achievements. Editable details are in `src/data/site.ts`, except writeup articles, which live as Markdown files in `src/content/writeups/`.

## Edit your content

Open `src/data/site.ts`. Replace the bracketed placeholders for your short and full name, role, bio, current focus, professional and personal social links (including YouTube and Instagram), project entries, certifications, achievements, resume summary, technical stack, and About sections. For each certification, add its name, issuing organization, year, and certificate URL; the Credentials page displays a `View certificate` link. This is the only file needed for those portfolio details. Replace each project's title, summary, architecture/security note, tags, and repository URL. Add a live or documentation URL in `live` when you have one; leave it as an empty string to hide that link.

To add a project, copy one complete project entry inside the `projects` list in `src/data/site.ts`, paste it before the list's closing `],`, and replace its title, summary, architecture note, tags, and links. Keep a comma between each project entry. The page will add the new row automatically.

The sample writeups are separate Markdown files in `src/content/writeups/`. Replace their placeholder content, or add a new `.md` file in that folder. Each writeup needs this frontmatter:

```yaml
---
title: "[WRITEUP TITLE]"
description: "[SHORT SUMMARY]"
pubDate: 2026-01-15
category: Cloud
tags:
  - "[TAG]"
---
```

Use `Cloud`, `AppSec`, `CTF`, or `DevOps` for `category`. The filename becomes the writeup URL slug. Write the article below the closing `---` in Markdown; headings, lists, and fenced code blocks are supported.

## Add your resume

Put your PDF at `public/resume.pdf`. The Resume page has a download link to that file.

## Preview and publish

Install Node.js 22 or newer, open a terminal in this folder, and run `npm install` once, then `npm run dev`. Open the local URL printed by Astro to preview your changes. Run `npm run build` to check the production site; the generated files are in `dist/`.

Push this project to a GitHub repository on the `main` branch. In the repository settings, open **Pages** and set the build source to **GitHub Actions**. The workflow at `.github/workflows/deploy.yml` builds and deploys each push. For a project repository, it automatically sets the base path to the repository name.