const owner = document.body.dataset.githubOwner || "the-last-architects";
const repo = document.body.dataset.githubRepo || "the-last-architects";

document.querySelectorAll("[data-github-link]").forEach((link) => {
  link.href = `https://github.com/${owner}/${repo}`;
});

document.querySelectorAll("[data-repo-link]").forEach((link) => {
  link.href = `https://github.com/${owner}/${repo}/tree/main/${link.dataset.repoLink}`;
});
