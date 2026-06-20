# Notes & Preferences

## How the user wants to be taught
- **Strongly visual learner.** Prefers images, diagrams, and pictorial explanations over reading. Every lesson should carry its weight visually — flow diagrams, charts, annotated visuals. We build these as clean, print-friendly SVG inside the lessons.
- Wants an **edge** for the internship — favour unique, high-signal, non-obvious sources over generic content. Worth surfacing primary sources, practitioner blogs, and Israel-specific material that the average intern won't have read.
- Career-grounded and motivated: this is the real start of their VC career, not a hobby.
- **Visual style = modern & clean / app-like** (chosen explicitly): sans-serif (Inter), white surface, rounded soft-shadow cards, single teal accent. The first-pass academic/Tufte serif look was rejected. Stylesheet `assets/lesson.css` is built to this spec — keep it consistent.
- **Quizzes must be proper interactive quizzes:** select an answer → click "Check answer" → told correct/incorrect, with the correct answer explicitly revealed. `assets/quiz.js` implements this; reuse it.

## ⚠️ Lessons must be SELF-CONTAINED (important)
The user opens lessons directly from disk (`file://`) in Safari. Browsers **block `file://` pages from loading CSS/JS in a sibling directory** (`../assets/...`), so externally-linked stylesheets/scripts silently fail and the lesson renders as raw unstyled HTML. **Fix:** inline the full CSS in a `<style>` block and the quiz JS in a `<script>` block inside every lesson `.html`. Use the system sans-serif stack (no external web-font link either). `assets/lesson.css` and `assets/quiz.js` remain the **master copies** — author/update them there, then paste the current version inline into each new lesson so the course stays consistent.

## Context
- Internship: VC fund, **Tel Aviv, Israel**, starting ~early July 2026.
- Complete beginner to VC (no prior knowledge disclosed yet).

## Teaching approach being used
- Knowledge-heavy topic, but with real skills (deal evaluation, cap-table reading, memo writing). Teach knowledge first, then drill with retrieval-practice quizzes for storage strength.
- Lesson cadence: short, single-win lessons in the zone of proximal development.
- Shared assets: `assets/lesson.css` (Tufte-inspired stylesheet), `assets/quiz.js` (reusable retrieval-quiz widget). Reuse before authoring new components.

## Open questions / to revisit
- What kind of fund is the internship at (stage: seed vs growth; sector focus)? Would sharpen the zone of proximal development. Ask once the user knows.
- Does the user want to join a community (e.g. an online VC/analyst forum) for wisdom? Not yet raised.
