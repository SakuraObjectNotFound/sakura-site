---
title: "How LocateAnything treats a bounding box as a unit"
description: "The sides of a bounding box need to agree on what’s inside. See how LocateAnything decodes locations in parallel."
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-26", "source": "https://arxiv.org/abs/2605.27365v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "给物体画框，四条边得商量着来。看看 LocateAnything 为什么要并行解码位置。"
---

Start the localisation question in LocateAnything with a ruler. A ten-pixel displacement becomes five pixels when the screenshot width is halved.

## Worked example · One button at two scales

Suppose a button spans horizontal coordinates 200 to 320 in an 800-pixel screenshot. Resize the whole image proportionally to 400 pixels. The expected edges are now 100 and 160.

Put both predicted boxes on the same scale before comparing centre displacement and width. A centre point can land on the button while an edge overlaps the neighbouring control.

### Research reference

[LocateAnything: Fast and High-Quality Vision-Language Grounding with Parallel Box Decoding · arXiv v1 · 2026-05-26](https://arxiv.org/abs/2605.27365v1)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would use two adjacent icons and log target selection, overlap with the neighbour and elapsed time separately. Those measurements reveal different consequences of a decoding change.

## A question to consider

When the icon is halved in size, should box error be reported in pixels or relative units?
