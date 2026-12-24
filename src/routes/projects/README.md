# Projects

The `/projects` page and the "Projects" box on the front page. It is for the bigger, polished side
projects. Small browser toys stay on [etc.porg.dev](https://etc.porg.dev).

## How to add a project

1. Put an image in `static/project-images/`. WebP, 3:2, about 960px wide, no people, with metadata
   stripped: `magick in.jpg -resize 960x640^ -gravity center -extent 960x640 -strip -quality 82 out.webp`
2. Create `src/projects/<slug>.md`:

```
---
title: "Project Name"
date: "YYYY-MM-DD"
description: "One or two plain sentences."
image: "/project-images/<slug>.webp"
imageAlt: "What the picture shows"
try: "https://..." # optional
code: "https://github.com/..." # optional
writeup: "/p/<post-slug>" # optional
---
```

Leave out the links that don't apply, but keep at least one. Don't leave the `#` comments in.
`date` is the release or first public date. It sets the order, and the page shows its month and year.

3. Run `pnpm generate-projects` and commit the updated `src/lib/generated/projects.json`. The build
   also does this, and checks the fields and that the image exists.

The page, the front page (newest three) and `/llms.txt` pick it up from there.
