<!-- SEO_HERO:START -->
# AI Job Search for Google Antigravity

<p align="center">
  <a href="https://github.com/ai-job-search-dev/ai-job-search"><img src="https://img.shields.io/badge/Upstream-ai--job--search--dev%2Fai--job--search-0f172a?logo=github" alt="Upstream Repository" /></a>
  <img src="https://img.shields.io/badge/Google_Antigravity-Free_Plugin-22d3ee" alt="Google Antigravity Free Plugin" />
  <img src="https://img.shields.io/badge/Skills-16-10b981" alt="Skills Count" />
  <img src="https://img.shields.io/badge/Subagents-3-a855f7" alt="Subagents Count" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="License" />
  <img src="https://img.shields.io/badge/Version-v1.7.4-6366f1" alt="Version" />
</p>

<p align="center">
  <img src="./assets/demo.gif" alt="AI Job Search for Google Antigravity — animated explainer demo" width="100%" />
</p>

<p align="center"><b>16 job-search skills, 3 read-only subagents, LaTeX CV templates & 20 Python tools</b><br/>Free community Antigravity plugin · <a href="./assets/demo.mp4">Watch HD MP4</a> · Full credit to <a href="https://github.com/ai-job-search-dev/ai-job-search"><b>Mads Lorentzen & contributors</b></a> · Questions or removal requests: <a href="mailto:29.sandesh.work@gmail.com">29.sandesh.work@gmail.com</a></p>

<!-- SEO_HERO:END -->
A free, native **Google Antigravity** plugin port of **[ai-job-search-dev/ai-job-search](https://github.com/ai-job-search-dev/ai-job-search)** (MIT License, by **Mads Lorentzen** and contributors).

Pinned upstream commit: `51fd2300f0624f74175253841d83831b75ab53aa` (CHANGELOG frozen at `1.7.4`).

> **Note:** This project has **no affiliated cryptocurrency, token, or paid sponsorship program**. See [CREDITS.md](CREDITS.md) and [LICENSE](LICENSE).

## What's Included

- **3 Core Skills** (verbatim upstream methodology):
  - `job-application-assistant` — full evaluation, CV/cover-letter tailoring, interview prep, and 10 reference guides (`01-candidate-profile.md` through `10-echo-traps.md`)
  - `scrape` — upstream `job-scraper` skill (mounted at `skills/scrape/` to match its frontmatter `name: scrape` verbatim)
  - `upskill` — skill-gap analysis and learning plan builder
- **13 Command Skills** (converted from upstream `.claude/commands/*.md`):

| Antigravity Skill | Upstream Command | Purpose |
| --- | --- | --- |
| `job-add-portal` | `/add-portal` | Generate a Job-Portal Search Skill for Your Local Market |
| `job-add-template` | `/add-template` | Register a Custom CV or Cover Letter Template |
| `job-apply` | `/apply` | Drafter-Reviewer Job Application Workflow |
| `job-expand` | `/expand` | Competency Expansion from Documents and Online Presence |
| `job-gmail-sync` | `/gmail-sync` | Sync Application Status from Gmail |
| `job-html-report` | `/html-report` | Generate Application Tracker Dashboard |
| `job-interview` | `/interview` | Prepare for an Interview on a Tracked Application |
| `job-notion-sync` | `/notion-sync` | Push Ranked Jobs and Applications to a Notion Database |
| `job-outcome` | `/outcome` | Record the Result of an Application |
| `job-rank` | `/rank` | Triage Scraped Jobs into a Ranked Shortlist |
| `job-reset` | `/reset` | Reset Candidate Profile Data |
| `job-setup` | `/setup` | Profile Onboarding |
| `job-story` | `/story` | Share How Your Search Went |

- **3 Read-Only Subagents** (`agents/*.md`):
  - `application-reviewer` — hiring-manager proxy that researches the company and critiques drafts
  - `posting-fetcher` — retrieves a posting, runs `tools/posting_guard.py`, returns metadata + verdict
  - `posting-scorer` — batch-fetches and scores scraped postings against your rubric
- **Supporting Toolkit:** `tools/` (20 Python helper scripts including `posting_guard.py`, `fetch_page.py`, `html_report.py`, `scrape_state.py`, `rank_state.py`, `verify_pdf.py`), `salary_lookup.py`, `cv/main_example.tex`, `cover_letters/` (`cover.cls`, `cover_example.tex`, `OpenFonts/`), `templates/README.md`, and `documents/README.md`.
- **No always-on rule:** Unlike coding plugins, this toolkit does not install an always-on `rules/AGENTS.md`, keeping unrelated prompts clean.

## Install

```powershell
git clone https://github.com/SandeshYaar/AI-Job-Search-Antigravity.git ai-job-search-antigravity
cd ai-job-search-antigravity

# Global Antigravity install (Windows / macOS / Linux)
node scripts/install.mjs --force

# Or via PowerShell / Bash wrappers
.\scripts\install.ps1 -Force
./scripts/install.sh --force

# Workspace-only install
node scripts/install.mjs --project /path/to/your-job-search-workspace --force
```

## External Prerequisites (Not Bundled)

- **Python 3.10+** (optional `pypdf` for PDF keyword checks, `openpyxl` for salary spreadsheets)
- **LaTeX** if compiling stock templates: `lualatex` for the CV (`moderncv`), `xelatex` for the cover letter (`cover.cls` + `fontspec`)
- **Bun** (optional) only if you install portal-search CLIs via `/job-add-portal` or `community-portals`
- **OAuth/MCP** only if you use `/job-gmail-sync` or `/job-notion-sync`

Keep personal files (`job_search_tracker.csv`, `job_scraper/seen_jobs.json`, tailored CVs, and `documents/applications/`) inside your private job-search workspace, **not** inside a public repo.

## Attribution & License

- **License:** MIT — see [LICENSE](LICENSE)
- **Credits:** [CREDITS.md](CREDITS.md)
- **Changes for Antigravity:** [NOTICE](NOTICE)
- **Upstream Docs:** [docs/upstream-README.md](docs/upstream-README.md), [docs/upstream-SETUP.md](docs/upstream-SETUP.md), [docs/upstream-SECURITY.md](docs/upstream-SECURITY.md)

<!-- GOOD_FAITH_NOTICE:START -->
---

## Good-Faith Community Notice & Contact

This repository (**AI-Job-Search-Antigravity**) is a **free, non-commercial community adaptation** built solely to help developers and users discover and run **[ai-job-search-dev/ai-job-search](https://github.com/ai-job-search-dev/ai-job-search)** natively inside **Google Antigravity**. It is **not** meant to harm, impersonate, mislead, or take credit away from **Mads Lorentzen & contributors** or any contributor.

- **All credit & authorship belong to the original creators:** Please star and support **[ai-job-search-dev/ai-job-search](https://github.com/ai-job-search-dev/ai-job-search)** first.
- **License preserved:** MIT — see [`LICENSE`](./LICENSE) (where shipped upstream), [`CREDITS.md`](./CREDITS.md), and [`NOTICE`](./NOTICE).
- **Not affiliated:** Not officially endorsed by or affiliated with the upstream creator(s), Anthropic, or Google.
- **Issues, attribution fixes, or takedown requests:** If you are the original creator, maintainer, rights holder, or anyone with any concern about this repository, please email **[29.sandesh.work@gmail.com](mailto:29.sandesh.work@gmail.com)** and it will be updated or removed promptly.
<!-- GOOD_FAITH_NOTICE:END -->
