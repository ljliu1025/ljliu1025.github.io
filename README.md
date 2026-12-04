# Luojie Liu · Academic Homepage & Portfolio

[Visit the website](https://ljliu1025.github.io/)

A bilingual academic homepage featuring research publications, selected projects, honors, experience and campus life.

## Architecture

- HTML / Liquid: reusable Jekyll layouts and section includes.
- CSS: original Pastel Aero styling, responsive layouts and interaction effects.
- JavaScript: language and theme switching, navigation, citation copying, project filters and image galleries.
- Python: local asset and duplicate-ID validation.
- Ruby / Jekyll: local development and static site generation.
- GitHub Actions: automated source validation.

## Update content

| Content | File |
| --- | --- |
| Profile | `_includes/home.html` |
| Education | `_includes/about.html` |
| Publications | `_includes/research.html` |
| Projects | `_includes/portfolio.html` |
| Honors | `_includes/honors.html` |
| Experience | `_includes/experience.html` |
| News | `_includes/news.html` |
| Life | `_includes/life.html` |
| Contact | `_includes/contact.html` |

Images live in `assets/images/`. Keep the English and Chinese `data-en` / `data-zh` attributes aligned when editing.

## Local development

Install Ruby, Bundler and Python 3. Then:

```sh
bundle install
ruby scripts/serve.rb
python scripts/check_site.py
```

Open http://localhost:4000. GitHub Pages can build the site from the main branch root. The validation workflow checks source files; Pages handles deployment separately.

## Migration from V5.2

See [migration instructions](MIGRATION.md). The existing visual design and content are retained. This version organizes content by HTML section includes rather than introducing a separate Markdown collection schema.

Personal photographs and research figures are not granted an open-source license by this repository.
