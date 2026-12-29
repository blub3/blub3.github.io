# blub3 portfolio

This repository hosts [blub3.com](https://blub3.com/). The default branch is `main`. The stack is Astro 7, TypeScript, CSS, and Markdown on Node.js 22.23.4, pinned in [.nvmrc](.nvmrc). GitHub Actions builds the static site and deploys `main` to GitHub Pages.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before updating the site. It shows where to edit project information and how to add milestones, screenshots, open work, and Xbox tools. It also covers Impressum updates and how to preview changes.

## Setup on a fresh machine

1. Install Git, GitHub CLI, and nvm. Use a shell that supports nvm, such as Bash or Zsh on macOS, Linux, or Windows through WSL. [Git](https://git-scm.com/install/) · [GitHub CLI](https://cli.github.com/) · [nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
2. Sign in with the GitHub account you use for the project, clone over HTTPS, and set your commit identity for this checkout. The email command uses your GitHub noreply address.

   ```sh
   gh auth login --hostname github.com --git-protocol https --web
   gh auth setup-git --hostname github.com
   git clone --branch main https://github.com/blub3/blub3.github.io.git
   cd blub3.github.io
   git config --local user.name "$(gh api user --jq '.login')"
   git config --local user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
   ```

3. Install the pinned Node version and dependencies, then start Astro. Open the URL printed in the terminal and use this checkout as your Codex workspace.

   ```sh
   nvm install
   nvm use
   npm ci
   npm run dev
   ```

Local development and ordinary builds work without environment variables.

| Variable | Where it comes from |
| --- | --- |
| `IMPRESSUM_ADDRESS` | GitHub Actions uses the existing repository secret for the production Impressum. For an optional local address preview, get the approved value from the site owner and follow [CONTRIBUTING.md](CONTRIBUTING.md) to set it in an ignored `.env` file. |
| `REQUIRE_IMPRESSUM_ADDRESS` | The GitHub Actions workflow sets this for production deployments. Local development needs no value. |

## Git workflow

Start each task from an up-to-date `main` with a clean working tree. Never commit directly to `main` or force-push shared branches. Use `codex/<type>-<short-description>` for branches. The following example starts a feature branch.

```sh
git switch main
git pull --ff-only origin main
git switch -c codex/feat-update-project-milestones
```

Keep commits small and use signed-off Conventional Commits such as **feat: add a milestone** or **fix: restore the tools links**. After checking and staging the intended files, commit, push the branch, and open a draft PR for review.

```sh
git commit -s -m "feat: update project milestones"
git push -u origin HEAD
gh pr create --draft --base main
```

## Coding and checks

- Match the surrounding Astro, TypeScript, and CSS. Use two spaces for indentation. Reuse shared components and styles. The repository has no configured formatter, linter, or automated test script.
- Run all configured tests and lint checks before each commit. Today, run the Astro build and the whitespace checks below. Preview affected pages and interactions, including keyboard use and a narrow viewport when relevant. Fix failing checks before committing.
- Explain any new dependency in the PR and include the updated lockfile. Never commit secrets, credentials, `.env` files, or generated output.

```sh
npm run build
git diff --check
git diff --cached --check
```

To serve the production build locally, use the URL printed by Astro.

```sh
npm run preview
```

## Project structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Home, About and Impressum, Privacy, project routes, and the 404 page |
| `src/layouts/`, `src/components/`, `src/styles/`, `src/scripts/` | Shared page chrome, project sections, styling, and browser interactions |
| `src/content/projects/` | Project summaries and open-work lists |
| `src/content/milestones/`, `src/content/xbox-tools/` | Dated project milestones and Xbox tool cards |
| `src/assets/`, `public/` | Source media and files copied to the site as-is |
| `src/content.config.ts`, `.github/workflows/build.yml` | Content validation and GitHub Pages build and deployment |

## Current priorities

- Refresh milestones when asked. Use verified results from [Huehuecoyotl](https://github.com/blub3/huehuecoyotl), [osx360-drivers](https://github.com/blub3/osx360-drivers), and [OpenBIOS](https://github.com/blub3/openbios). Add Markdown entries using [CONTRIBUTING.md](CONTRIBUTING.md) and distinguish shipped features, host tests, and tests on real hardware.
- Use the [public vBlub repository](https://github.com/blub3/vBlub) and tagged release documentation for verified portfolio updates. Follow [CONTRIBUTING.md](CONTRIBUTING.md) to refresh the approved beta packages. Keep private development repository links, commit identifiers, test logs and downloads out of the public site and PRs.
- Keep each project's `next` list current. The tracked lists cover Windows signing for Huehuecoyotl and graphics, processor stability, and AltiVec work for Xbox 360. Check the source repositories before updating a claim.
- Keep release and download links out of project updates until the owner approves them. Keep the Xbox firmware and driver risk warning next to the source links, and keep the owner's full name and address on About. Use original or freely reusable demo media and include any required credits.

## Definition of done

The build and applicable checks pass, and the affected pages work in the local preview. Update docs whenever a change affects setup, maintenance, or how contributors add content. Review the diff for stray files and secrets. Open a PR with a summary, verification steps, and any relevant source links. Merging into `main` deploys the site.
