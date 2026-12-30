# RimTUB Docs

This repository contains the source code for the [RimTUB documentation](https://docs.rimtub.app), built with Docusaurus. The RimTUB application source code is in [RimTUB/RimTUB](https://github.com/RimTUB/RimTUB).

## Where to find the source files

| What you want to edit | Location |
| --- | --- |
| Current English documentation | [`docs/`](./docs/) |
| Current Russian translations | [`i18n/ru/docusaurus-plugin-content-docs/current/`](./i18n/ru/docusaurus-plugin-content-docs/current/) |
| Documentation for previous versions | [`versioned_docs/`](./versioned_docs/) and [`i18n/ru/docusaurus-plugin-content-docs/`](./i18n/ru/docusaurus-plugin-content-docs/) |
| Changelog | [`changelog/`](./changelog/) and [`i18n/ru/docusaurus-plugin-content-docs-changelog/current/`](./i18n/ru/docusaurus-plugin-content-docs-changelog/current/) |
| Navigation and site configuration | [`sidebars.js`](./sidebars.js) and [`docusaurus.config.js`](./docusaurus.config.js) |
| Home page and styles | [`src/pages/`](./src/pages/) and [`src/css/`](./src/css/) |
| Images and custom domain | [`static/`](./static/) |

When editing a page, update both language versions. For a new page, set a stable `id` and `slug`, add it to `sidebars.js`, and create the Russian translation at the same relative path. Avoid changing existing URLs or heading anchors: other sites may link to them. Edit a previous version only when the correction applies to that version.

## Report an issue or suggest an improvement

Found a mistake or have an idea for improving the documentation? [Open an issue](https://github.com/RimTUB/Documentation/issues) or [submit a pull request](https://github.com/RimTUB/Documentation/pulls). Include a link to the affected page and, if possible, suggested wording. Documentation changes should include both English and Russian text.

## Run locally

Install Node.js 22 or newer, then run these commands from the repository root:

```bash
npm ci
npm run start
```

Open the address printed by Docusaurus. To run the Russian version instead, use `npm run start:ru`.

Before opening a pull request, build both languages and check existing routes and code examples:

```bash
npm run build
node scripts/verify.mjs
node scripts/verify-new-examples.mjs
```

The build also checks internal links and heading anchors. Use `npm run serve` to preview the production build locally.

## Versions, translations, and changelog

The current English pages are in `docs/`, with Russian translations in `i18n/ru/docusaurus-plugin-content-docs/current/`. Previous versions live in `versioned_docs/` and the matching `i18n/ru/` directories. Before updating the current documentation for a new release, snapshot it with `npm run docs:version -- VERSION`, copy the current Russian translations into the matching version directory, and run the build. Docusaurus does not copy translations automatically.

Add each release to `changelog/` as a separate Markdown file and add its Russian translation to `i18n/ru/docusaurus-plugin-content-docs-changelog/current/`. Include only confirmed versions, dates, and changes.

Search indexes are generated locally for each language during the build. No external API is required.

## Deployment

The [GitHub Actions workflow](./.github/workflows/deploy.yml) runs on pushes to `main` or by manual dispatch. It installs dependencies with `npm ci`, builds both languages, checks routes, and deploys the result to GitHub Pages. The custom domain `docs.rimtub.app` is set in [`static/CNAME`](./static/CNAME). Before the first run, select **GitHub Actions** as the GitHub Pages source in the repository settings. No DNS changes are required.
