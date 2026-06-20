# Learn VC — a personal Venture Capital course

A self-paced, visual course on **how venture capital works**, built for someone starting a VC
internship in Tel Aviv. It was generated interactively with **Matt Pocock's `/teach` skill** for
Claude Code, and is structured so it can be **continued, extended, or rebuilt** by anyone with
Claude Code.

Each lesson is a single, self-contained HTML file with embedded styling, diagrams, and an
interactive quiz — just open it in a browser. No build step, no dependencies.

---

## 🚀 Quick start (just want to read the lessons?)

Open any file in `lessons/` in your browser:

```
lessons/0001-the-vc-business-model.html
```

That's it. Each lesson has clean visuals, a worked example, and a quiz (select an answer →
**Check answer** → get told right/wrong with the correct answer revealed). They print well too.

---

## 🧭 What's in here

| Path | What it is |
|------|------------|
| `MISSION.md` | **Why** this course exists — the real-world goal everything is grounded in. Start here. |
| `lessons/*.html` | The lessons. Numbered `0001-…`, each teaches one tightly-scoped thing. Self-contained. |
| `RESOURCES.md` | Curated, high-trust sources (primary sources, not SEO blogspam) behind every claim. |
| `reference/*.html` | Compressed cheat-sheets / quick-reference docs (built as the course grows). |
| `learning-records/*.md` | What the learner has actually understood — drives what to teach next. |
| `assets/lesson.css`, `assets/quiz.js` | **Master copies** of the shared styling + quiz logic. |
| `NOTES.md` | Teaching preferences + **the format rules** (read this before authoring a lesson). |

---

## 🛠️ Continuing the course with Claude Code

> **Note:** This repo does **not** bundle the `/teach` skill itself — get it from
> [Matt Pocock's course](https://www.aihero.dev/) and drop it into `.claude/skills/teach/`.
> Everything else needed to continue (mission, resources, learning records, format rules) is here.

1. Install the `/teach` skill (see note above) and open this folder in Claude Code.
2. Run `/teach`. The skill reads `MISSION.md`, `NOTES.md`, `RESOURCES.md`, and the
   `learning-records/` to work out what to teach next, then builds the next lesson.
3. Ask it for a specific topic, or let it pick the next step in the learner's zone of proximal
   development.

Even **without** the skill, you (or any AI agent) can extend the course by hand: read `NOTES.md`
for the format rules, copy an existing lesson in `lessons/` as a template, and follow the same
self-contained pattern.

### ⚠️ Non-negotiable format rules (this is what makes the visuals work)

These are recorded in `NOTES.md` and **must** be followed, or you get the "no visuals / wrong
format" problem:

- **Lessons must be SELF-CONTAINED.** Inline the full CSS in a `<style>` block and the quiz JS in
  a `<script>` block inside every lesson `.html`. Browsers **block `file://` pages from loading
  CSS/JS in a sibling folder** (`../assets/...`), so externally-linked files silently fail and the
  page renders as raw, unstyled text. `assets/lesson.css` + `assets/quiz.js` are the master copies
  — keep them updated, then paste their current contents inline into each new lesson.
- **Visual-first.** The learner is a visual thinker. Every lesson carries its weight with clean,
  hand-built **SVG diagrams**, charts, and worked examples — not walls of text.
- **Modern, clean, app-like style.** System sans-serif, white cards, soft shadows, one teal
  accent. (No external web fonts — they don't load over `file://` either.)
- **Proper quizzes.** Select an answer → click **Check answer** → told correct/incorrect, with the
  correct answer explicitly revealed. Use the `assets/quiz.js` markup contract.
- **Cite everything** from `RESOURCES.md`. Don't invent facts (see "Accuracy" below).

---

## ✅ Accuracy & sourcing

Lessons are grounded in the trusted sources listed in `RESOURCES.md` (a16z, Paul Graham, Brad
Feld, the Kauffman Foundation, Startup Nation Central, the Israel Innovation Authority, etc.),
and claims should be cited back to them. The **foundational mechanics** (the 2-and-20 model,
carried interest, the power law, the J-curve) are well-established and stable.

**Treat time-sensitive figures as needing a re-check** before you rely on them — e.g. annual
funding/exit totals, specific fund sizes, valuations. These move, and any AI-generated number
should be verified against the cited primary source. When in doubt, open the source.

---

## 📄 Licensing note

The lesson content in this repo is a personal study aid. The `/teach` skill used to build it is
**Matt Pocock's** and is **not** included here — get it from his course if you want to continue
building lessons.
