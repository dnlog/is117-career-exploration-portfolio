# Portfolio plan

This page records a plan for helping an early-career hiring reader find and verify portfolio evidence. It is a working plan: decisions based on the current repository are labeled, and the uncompleted classmate check is not reported as finished.

## Role, reader, and goal

**Target-role hypothesis:** Business Analyst internship, with an interest in work that connects people, systems, and decisions. The existing portfolio uses this focus. The career research also describes AI implementation and operations roles, which may be relevant, but it does not establish one exact job as my confirmed target. I should compare this hypothesis with the sourced postings before calling it final.

**Reader:** A hiring manager or recruiter reviewing a college student's work for an internship in the New York/New Jersey area.

**Goal:** Within a short visit, the reader can identify what I contributed to both class projects, open the evidence and code, review my résumé draft, and find my public profiles. Claims about my contribution must be clear and must not take credit for teammates' work or AI-generated implementation.

Relevant research: [AI role map](/roles), [employer postings](/postings), and the current [portfolio A/B review page](https://dnlog.github.io/is117-career-exploration-portfolio/portfolio/build-ab.html).

## Layouts, tools, and choice

| Option | How it presents the work | Strength for this reader | Tradeoff |
| --- | --- | --- | --- |
| **Build A — editorial** | A calm, linear story with context before each case study and a résumé callout. | Gives enough context to understand why a project matters and which parts I did. | A reader may have to scroll; the name, target role, and project links need to be easy to spot. |
| **Build B — project index** | A compact index and grouped action links for scanning. | Makes destinations and project categories visible quickly. | Short summaries can make my decisions and contribution harder to understand. |

**Provisional choice: Build A, with a clearer first screen and direct evidence links.** This matches the existing A/B decision and supports a research-minded, explanatory impression. The classmate's notes suggested putting my name and internship focus first, making my contribution and deliverable more visible, and adding direct navigation. Those are planned improvements to the chosen layout; I have not treated the uncoached comparison as complete.

**Tools:** The documentation site uses VitePress and GitHub Pages. The portfolio variants are static HTML/CSS under `docs/public/portfolio/`, published with the same GitHub Actions Pages workflow. GitHub repositories and the live T-shirt site provide inspectable project evidence. The research repo, T-shirt repo, and group repo are linked below.

## User stories and checks

| User story | Check |
| --- | --- |
| As a hiring manager, I can find the **Form T-shirt project**, understand my brand and information-design decisions, and open the current site or code. | Give a classmate the portfolio link without coaching. Ask them to point out my contribution, open the live Form site, and open its repository. Record success, hesitation, and what they expected to click. |
| As a hiring manager, I can find the **group archetype project**, tell which profile is mine, and open the team evidence without assuming I wrote everyone's work. | Ask the classmate to find my Sage profile and group repository from the portfolio. Check that the profile link opens and that the page clearly credits the group. |
| As a hiring manager, I can find and review the **résumé draft** after seeing the projects. | Ask the classmate to locate and open it in both layouts. Check for editing prompts, unsupported facts, and whether the project evidence is easy to connect to the résumé. Keep it labeled as a draft until its facts are confirmed. |
| As a hiring manager, I can open the **portfolio source and all three project repositories**. | Ask the classmate to open the portfolio repo, T-shirt repo, and group repo from the site. Check each link at phone width and with keyboard navigation. |
| As a hiring manager, I can open the student's **GitHub and LinkedIn profiles** and see a clear follow-up route. | GitHub profile link is available. The exact LinkedIn URL is not confirmed in the project record, so it must remain a placeholder in the plan and must not be guessed or published as a real link. Once I supply/verify it, check both profile links in each layout. |

Repository links: [portfolio and research repo](https://github.com/dnlog/is117-career-exploration-portfolio), [T-shirt repo](https://github.com/dnlog/is117-brand-studio), and [group archetype repo](https://github.com/dnlog/archetype_design_persusion). Current portfolio pages: [Build A](https://dnlog.github.io/is117-career-exploration-portfolio/portfolio/index.html), [Build B](https://dnlog.github.io/is117-career-exploration-portfolio/portfolio/build-b.html), and [résumé draft](https://dnlog.github.io/is117-career-exploration-portfolio/portfolio/resume.html).

## Component, state, and safeguards

A **component** is a reusable page piece, such as a case-study card that repeats the project name, my role, a short result, and evidence links. Reusing the same pattern for the T-shirt and group projects makes them easier to compare.

**State** is information that can change while someone uses a page. On the T-shirt site, the selected size and the contents of the demo bag are state: choosing a size and adding the shirt updates the bag count and summary. In this portfolio, a future filter or expanded project detail would also be state. State should help readers; it should not be used to collect private details.

Privacy checks:
- Keep the personal career reflection and eligibility details in Canvas, not on the public site.
- Publish only profile/contact information I have chosen and verified. Do not guess or expose a LinkedIn URL, phone number, or email.
- Use only confirmed project facts and label the résumé as a draft until I verify its education, dates, skills, experience, and contact details.
- Keep the T-shirt interaction fictional and local to the browser; do not request real payment or personal information.

## Accessibility, phone, and measurement plan

**Keyboard check:** Starting at each layout's first screen, use Tab, Shift+Tab, Enter, and Space. Confirm visible focus, a working skip link, sensible order, working project/profile links, and no keyboard trap.

**Phone check:** At a 360-pixel viewport, repeat the find-project, open-résumé, and open-code tasks. Check readable text, no sideways scrolling, and tap targets that are easy to use.

**Measure one thing:** Whether the classmate completes each task without coaching, plus time to the first successful project link. Use a stopwatch and an anonymous paper tally with task names and hesitation notes; do not record private personal details. Compare the same tasks in A and B before choosing the layout.

## AI use and checking

AI helped turn the existing career research and portfolio evidence into draft audience assumptions, user stories, and test ideas. I reviewed the draft against the repository pages, linked project records, and current portfolio pages. I will correct any claim that the sources do not support, and I make the final choices. In particular, the exact target posting and LinkedIn profile still need owner confirmation.

## Peer feedback and plan revision

The portfolio repository contains classmate feedback in [issues #1–#7](https://github.com/dnlog/is117-career-exploration-portfolio/issues). I used the actionable notes as plan evidence:

- [Issue #2](https://github.com/dnlog/is117-career-exploration-portfolio/issues/2) said a recruiter starting at the research site needs a direct path to the candidate portfolio.
- [Issue #3](https://github.com/dnlog/is117-career-exploration-portfolio/issues/3) said the first screen should identify the student and internship focus before the tagline.
- [Issue #4](https://github.com/dnlog/is117-career-exploration-portfolio/issues/4) said project summaries should make the student's contribution and strongest evidence easier to spot.
- [Issue #5](https://github.com/dnlog/is117-career-exploration-portfolio/issues/5) found the Build B index looked clickable but was plain text.
- [Issues #6 and #7](https://github.com/dnlog/is117-career-exploration-portfolio/issues/6) ([#7](https://github.com/dnlog/is117-career-exploration-portfolio/issues/7)) identified an unfinished résumé and an unconfirmed LinkedIn/contact route.

**Revision made in this plan:** prioritize a direct portfolio entry, a name-and-role first screen, scannable contribution summaries with evidence links, functional navigation, and privacy-safe profile/contact checks. Keep Build A as a provisional choice until both layouts are tried with the same uncoached tasks.

**Still to record:** ask a classmate to explain one user story back and describe how they would test it. The issue notes above provide useful critique, but the repository does not record that specific teach-back yet. Add their explanation and any change to this page after the check.
