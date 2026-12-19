# Hallo! German in 90 days

This static website includes all 90 lessons, vocabulary, quizzes and the Berlin illustration. No installation, API key, database or build step is needed.

## Publish with GitHub Pages

1. Create a repository named `german-90`. GitHub Free requires a public repository for Pages. Assume your Pages site will be publicly visible.
2. Extract the ZIP. Upload the five files directly into the repository root and commit to `main`. The root should contain index.html, app.js, lessons.js, berlin.png and README.md.
3. In Settings → Pages → Build and deployment, choose Deploy from a branch. Select main and / (root), then Save.
4. Once deployment finishes, use Visit site in Settings → Pages. The typical address is https://YOUR-USERNAME.github.io/german-90/
5. Check Start lesson and Reveal meaning. Future commits to main update the site.

[GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Using the course

Open index.html locally for a quick preview. Use the hosted version for regular study. Progress, notes and starred entries stay in browser storage on that origin. They do not transfer from the original private site. Audio requires a German speech voice on the device. Speaking tasks are self-assessed.

To edit lessons, keep the six pipe-separated fields per line in lessons.js. Separate vocabulary pairs with semicolons and German from English with a tilde. Keep all asset links relative so the site works under a repository path.
