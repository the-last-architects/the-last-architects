# The Last Architects

Public home and research repository for **The Last Architects**, an independent open research group founded in 2026 by Di Yan.

Read the group's public founding statement in [FOUNDING.md](FOUNDING.md).

## Run locally

This is a dependency-free static site. Open `index.html` directly, or serve the folder with any static file server.

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a public repository named `the-last-architects` under the GitHub account or organization that will own the group.
2. Push `index.html`, `styles.css`, and `script.js` to the default branch.
3. Open repository settings and select **Pages**.
4. Choose **Deploy from a branch**, select the default branch and the root folder, then save.
5. In `index.html`, update `data-github-org` if the actual GitHub organization handle differs.

The site uses `data-github-owner` and `data-github-repo` to build the GitHub links. Research folders are configured through the `data-repo-link` attributes in `index.html`.

## Content decisions

The page uses provisional research themes and dates so the group has a coherent public-facing starting point. Replace the project descriptions, notebook entries, email address, and research folders with the group's confirmed details before publishing.
