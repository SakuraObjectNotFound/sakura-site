---
title: "Gemini Decision 2 and the blank signature line"
description: "Test a document routing rule on three purchase orders, including one with a missing page."
pubDate: "2026-12-19"
updatedDate: "2026-12-26"
firstPublished: "2026-12-19"
ai: {"kind": "news", "eventDate": "2026-12-15", "source": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/", "publisher": "Google"}
tags: ["AI News", "Google", "Gemini"]
featured: false
draft: false
summaryZh: "把一份采购单拆成三个判断，用缺页和空白页检验自动分流的可靠性。"
---

A purchase order arrives by email. Page one says it takes effect once both parties sign. Page two is missing. A confident answer to “Has this been signed?” could send the buyer on a needless errand.

In its [15 December announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/), Google introduced Gemini Decision 2 for decisions over PDFs, images, audio, video and text. The [Decisions API](https://ai.google.dev/gemini-api/docs/decisions-api) supports yes/no questions, choices and scores. That makes it possible to ask several narrow questions about one document.

## Check visibility first

Prepare three fictional orders with identical first pages. Attach a signed second page to A and an unsigned one to B. Submit only the first page for C. First check the page numbers, then visibility of the designated box, then the presence of handwriting in that box.

| Order | Evidence | Next step |
| --- | --- | --- |
| A | Both pages, handwriting visible in the box | Send for signature verification |
| B | Both pages, entire box visible and empty | Ask for a signature |
| C | Only page one arrived | Ask for the missing page |

Crop the bottom right corner from the second page of A and try again. The page count still passes. If the box has disappeared, route the file to the insufficient-evidence queue. A visible mark alone cannot establish authenticity. For the cropped A, score page completeness, box visibility and handwriting as “yes, no, unknown”. Recording “no” in the last field could trigger a needless request for a signature.

## The cost of asking three questions

The [launch pricing notes](https://ai.google.dev/gemini-api/docs/pricing#gemini-decision-2) count shared input once within a request. Each question adds its own instructions. With an 8,000-token document and three 100-token questions, one request carries the document once, roughly 8,000 + 3 × 100 = 8,300 input tokens. Three separate requests each carry the document, roughly 3 × (8,000 + 100) = 24,300 tokens before formatting overhead. Check free-tier access and limits for the project.

## Reflections

For C, I would change “You forgot to sign” to “Could you send page two?” The original could carry the most magnificent signature in the world, invisible from a page away. Separating a missing view from a blank box saves both sides another hunt through the files.

## A question to consider

Page two arrives, but half the signature box in the lower right is cropped out. What one sentence would tell the sender exactly what to photograph again?
