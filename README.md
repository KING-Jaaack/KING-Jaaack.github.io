# Jack Wang — Robotics & Intelligence

Personal engineering notes at [king-jaaack.github.io](https://king-jaaack.github.io/).

## Local development

Use Hugo 0.148.2. The layouts, CSS, JavaScript and SVG illustrations are in this repository. No package install or theme checkout is needed.

```sh
hugo server -D
hugo new content posts/my-article.md
hugo --gc --minify
```

Add a short description and topic in the front matter. Start article sections at H2. The template renders the title, table of contents and tags. Use `\(…\)` for inline math and `$$…$$` on separate lines for display math. Hugo builds MathML at compile time.

Publishing a non-draft post to main updates the homepage, writing list, archive, full-text search and RSS feed through GitHub Pages.

Inter, Newsreader and IBM Plex Mono are self-hosted Latin subsets. License files are under `static/fonts`.
