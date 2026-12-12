---
title: "How LocateAnything treats a bounding box as a unit"
description: "LocateAnything explores parallel decoding of boxes and points, treating the geometry of a location as a unit. Screenshot annotation offers a simple setting in which to examine the result."
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-26", "source": "https://arxiv.org/abs/2605.27365v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "LocateAnything 研究用并行方式解码框和点，把一个物体的位置当成有内部关系的几何量来处理。页面标注场景尤其容易检查这种差别。"
---

## One button at two scales

Suppose a button spans horizontal coordinates 200 to 320 in an 800-pixel screenshot. Resize the whole image proportionally to 400 pixels. The expected edges are now 100 and 160.

Put both predicted boxes on the same scale before comparing centre displacement and width. A centre point can land on the button while an edge overlaps the neighbouring control.

### Research paper

[LocateAnything: Fast and High-Quality Vision-Language Grounding with Parallel Box Decoding · arXiv v1 · 2026-05-26](https://arxiv.org/abs/2605.27365v1)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would use two adjacent icons and log target selection, overlap with the neighbour and elapsed time separately. Those measurements reveal different consequences of a decoding change.

## A question to consider

When the icon is halved in size, should box error be reported in pixels or relative units?
