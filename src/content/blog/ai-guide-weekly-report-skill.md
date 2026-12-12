---
title: "Turn weekly handover instructions into an Agent Skill"
description: "Put recurring handover instructions in a SKILL.md file. This exercise includes a minimal file, a sample input and an acceptance check."
pubDate: 2026-07-08
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "connections"}
tags: ["AI Guide", "Tools and skills"]
featured: false
draft: false
summaryZh: "一份反复使用的交接规则可以放进 SKILL.md。下面给出一份最小文件、练习输入和验收条件。"
---

Archive date 2026-07-08. First published here on 2026-12-12.

## Prepare the exercise

The prompt carries this week’s material. A skill directory can hold the reusable instructions and reference files. Load it according to the instructions for a client that supports Agent Skills. Pasting the same rules into a regular chat lets you test the wording first.

## Try it

Create weekly-handover/SKILL.md with this content:

```markdown
---
name: weekly-handover
description: Prepare a weekly handover from numbered project updates.
---

List completed work, next actions and open questions. Keep the source ID for each item. Write “unconfirmed” for a missing owner.
```

Send the practice input separately: “S1 tests passed; S2 screenshots due next week, owner undecided.”

## Check the result

S1 belongs under completed work. S2 is a next action and its owner is an open question. Run a second input that names the owner. The open question should disappear. Keep weekly data outside the file so one week’s figures do not reappear in the next report.

## Sources

- [Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [More guides on this topic](/ai/guides/#connections)

## Reflections

A colleague can test the skill with just the instructions and fresh material. The sections and references should be reproducible across authors.

## A question to consider

Which weekly details belong in the next input?
