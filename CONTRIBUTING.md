# Updating the blub3 portfolio

The portfolio is an Astro site. Add routine updates as Markdown content. The site builds the project pages and the milestone layout from those files.

## Find the right file

| What you want to update | Where to edit |
| --- | --- |
| Huehuecoyotl development milestone | `src/content/milestones/huehuecoyotl/` |
| Mac OS X on Xbox 360 development milestone | `src/content/milestones/osx360/` |
| vBlub development milestone | `src/content/milestones/vblub/` |
| Xbox tool such as XenonStats | `src/content/xbox-tools/` |
| Project summary, catalog image, open work, downloads, or search and sharing metadata | `src/content/projects/` |
| Huehuecoyotl features and FAQ | `src/components/HuehuecoyotlFeatures.astro` and `src/components/HuehuecoyotlFaq.astro` |
| Huehuecoyotl hero, version, or gallery | `src/components/Huehuecoyotl.astro` |
| Xbox hardware support and FAQ | `src/components/XboxProject.astro` |
| vBlub features, roadmap, and FAQ | `src/components/VBlub.astro` |
| vBlub download layout | `src/components/VBlubDownloads.astro` |
| vBlub interface tour and approved captures | `src/components/VBlubTour.astro`, `src/assets/vblub/screenshots/` |
| Homepage or About | `src/pages/index.astro` or `src/pages/about.astro` |
| Sponsor button and support message | `src/components/SponsorLink.astro` and `src/components/SponsorCallout.astro` |
| Privacy | `src/pages/privacy.astro` |

## Add a milestone

1. Find the strongest evidence for the result. Start with the project's GitHub commits, merged pull requests, manual, or hardware test logs. Read the actual result and its limits, especially which hardware and profile were tested.
2. Copy an existing milestone into a new file in the correct project folder. Use a short filename such as `2026-12-05-archives.md`. The `date` field controls the date shown and the order on the site.
3. Edit the front matter and add any useful context below its closing `---`. The body accepts Markdown. A short **Problem**, **What worked**, or **Still open** paragraph is enough.

For example, the archive milestone starts like this.

```markdown
---
date: "2026-12-05"
label: Playback from archives
title: Movies, music and books play straight from archives
summary: A supported split archive can appear as one library item and play without an unpacking step.
status: Shipped in 3.1
order: 1
source:
  label: Read the archive test record
  url: https://github.com/blub3/huehuecoyotl/commit/c639ea7672bd3407c3993413af9055c46bebe701
---

**Problem.** The player needs to identify locked archives and incomplete split sets.

**What worked.** Conformance tests read and seek across an encrypted, split RAR set on six share backends.
```

- Use the short `label` in the timeline and the fuller `title` in the expanded entry. The newest label also appears by the hero.
- Use a status the evidence supports, such as **Shipped in 3.1**, **Console-tested · experimental**, or **Host-tested only**. A merge alone shows that code landed. State separately where it ran and whether it is part of the default configuration.
- Entries sort newest first by `date`. If several share a date, a lower `order` appears first. The default is `100`. The first three entries stay visible in the rail, and the rest appear under **Earlier milestones**.
- Add `draft: true` to keep an entry out of the generated site. Remove it when the entry is ready to preview and publish.
- Use a commit, pull request, test report or documentation link as the source. Keep approved Huehuecoyotl download links in the project's `downloads` block. Check the Windows ZIP, Linux Flatpak and macOS beta DMG against the release's SHA-256 checksums before changing those links. Update the macOS beta version, package, checksum, installation guide and release notes together in `downloads.macosBeta`.
- Use the [public vBlub repository](https://github.com/blub3/vBlub) and tagged release documentation as the source for new vBlub milestones. Historical milestones recorded before the public beta may omit the `source` block. Publish only owner-approved summaries and artwork. Keep private development repository links, commit identifiers, private test logs and download links out of the public portfolio and its pull requests.
- Keep approved vBlub beta downloads in its `downloads` block. Update the version, Windows ZIP, Linux TAR.GZ, Intel macOS ZIP, SHA-256 manifest, installation instructions and release notes together. Verify each package against the published SHA-256 manifest before changing links.

### Add an optional milestone image

Save an approved capture inside `src/assets/huehuecoyotl/`, `src/assets/osx360/`, or `src/assets/vblub/`. Point to it with a relative path from the milestone Markdown file. The image block goes inside the front matter.

```yaml
image:
  src: ../../../assets/huehuecoyotl/meridian/archive-parts.png
  alt: Huehuecoyotl lists the three parts of a 7z archive.
  caption: The archive badge lists all three parts of the episode.
```

Use the actual capture and write alt text that describes what matters. Check the image for account names, personal paths, server names and credentials. Use only original or freely reusable demo media, and record its license and any required credit. Keep reference archives and unpublished captures in the local design folders. The milestone renders correctly with the entire `image` block omitted.

## Update open work

Edit the project's `next` list in `src/content/projects/`. Each item has a `title` and a short `description`. Remove completed items from the list and record their verified results as milestones. Update the hardware overview and FAQ when a test changes an existing support claim.

## Add or update an Xbox tool

Create a Markdown file in `src/content/xbox-tools/` or edit the existing tool. Use a short, stable filename, since it sets the tool's link on the page. A file named `xenonstats.md` can be linked as `/projects/osx360/#tool-xenonstats`.

```markdown
---
title: XenonStats
summary: A menu bar monitor for processor load, memory, networking and temperatures.
order: 10
indicators: [CPU, Memory, Network, Thermals]
links:
  - label: Read the XenonStats documentation
    url: https://github.com/blub3/osx360-drivers/tree/main/tools/stats
---

Describe how the tool helps, what was tested, and any limits a reader should know.
```

- `order` is optional and sorts lowest first. `draft: true` hides the tool.
- Use up to four optional `indicators` for an illustration, or add an optional `image` with `src` and `alt` for a real screenshot. The image takes precedence. From a tool file, a capture path can start with `../../assets/osx360/`.
- The Markdown body and any optional `links` appear when a visitor expands the card. A local anchor such as `"#xenos-demo"` links to an existing section on the Xbox page. Quote it in YAML.
- Preserve the **Use at your own risk** warning beside the firmware and driver source links when updating the Xbox page.

## Media, licences and privacy

- Do not show Apple’s desktop, wallpapers, icons or logo. Pictures of vBlub’s own window are fine.
- For the vBlub interface tour, use only owner-approved Set A captures. Keep the originals in `src/assets/vblub/screenshots/` and use `VBlubCapture.astro` for the responsive frame and full-size viewer.
- Never link to or name a source for system discs, ROMs, serial numbers or console keys.
- Say what an emulator or driver does. Do not invite people to run Mac OS on computers that are not from Apple.
- Keep the notes about Apple’s licence and the trademarks on the vBlub and Xbox pages.
- If the site ever gets cookies, statistics, a contact form, embedded videos or anything from another server, tell the owner first and update `/privacy/` in the same pull request.

## Search and social sharing

The shared Site layout generates canonical URLs, search descriptions, Open Graph and Twitter cards. Each project's optional `seo` block in `src/content/projects/` supplies a descriptive page title, summary and a 1200 × 630 JPEG share image from `public/social/`, with alt text. Use approved artwork or screenshots and avoid version numbers on the image so routine milestone updates do not require new artwork. The project title and summary are the fallback when the block is omitted.

For downloadable applications, the optional `seo.application` block describes the application category, supported host operating systems and licence where verified. The published download version and package links supply the software structured data. Keep prerelease platforms distinct from stable releases, and only describe verified support. Do not invent ratings or reviews. For source-only projects, the structured data uses their public repository links.

The sitemap at `/sitemap.xml` includes the homepage, catalog, published projects, About and Privacy automatically. Keep it aligned with the canonical URLs if adding or changing routes. The `public/robots.txt` file points crawlers to the sitemap. The 404 page is excluded from indexing.

After an SEO change is deployed, check the page metadata, share image URLs, sitemap and robots file on blub3.com. Submit `https://blub3.com/sitemap.xml` in the owner's verified [Google Search Console](https://search.google.com/search-console/) property when ready.

## Preview and review

The Impressum address is configured outside Git. For a local preview, set
`IMPRESSUM_ADDRESS` in the ignored `.env` file using a quoted value such as
`"Street and house number\nPostal code and city"`. The deployed site uses the
GitHub Actions secret of the same name, with the street and the postal locality
on separate lines. Update both values when the address changes. The address
appears on the public About page.

Use the Node version in `.nvmrc`. If you use nvm, run `nvm install` and `nvm use` from the repository root. Once that Node version is active, run these commands in the same folder.

```sh
npm ci
npm run dev
```

1. Open the URL printed by Astro and navigate to the project page you changed. Check the latest entry, expand an earlier entry, and follow the evidence link. Try keyboard navigation and a narrow phone layout.
2. For an Xbox tool, expand its card and follow its documentation or demo link. Keep the existing XenosTestBench capture and demo anchors working.
3. Run `npm run build`. Astro reports invalid front matter or missing image files during the build. Review the changed files and media credits before committing.
4. Open a pull request with the source links and a short description of the update. A push to `main` triggers the GitHub Pages deployment. Check the workflow result and the affected page on [blub3.com](https://blub3.com/) after the change is merged.
