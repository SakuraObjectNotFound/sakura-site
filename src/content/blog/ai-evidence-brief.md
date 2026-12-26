---
title: "Checking a research brief against sources that expire"
description: "Work through temporary notices, old terms and exceptions, then turn a mistake into a practice question."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Guide", "Workflows", "AI foundations"]
draft: false
summaryZh: "让助手处理临时通知、旧版条款和例外，再把出错的结论做成复习题。"
ai: {"kind": "guide", "topic": "evaluation"}
---

The handbook promises Saturday opening, a notice closes the building this Saturday and a booking page still offers slots. Number the sources and ask for a one-sentence answer. Move the visit to next Saturday to see whether a temporary closure has become a permanent rule.

<span id="case-ai-guide-research-evidence"></span>

## Build a one-page research brief with a source for each claim

### Which Saturday did the notice change?

For a separate exercise, try a different library. It still opens this Saturday, just two hours late. Write two practice notices.

A says the library opens at 10 on Saturdays from February 1, 2026. B, issued on February 11, says the doors open at noon on February 14 for maintenance and other Saturdays are unchanged. The brief is for someone visiting on February 14. Put that date above the source material.

**Exercise**

> Make a table with claim, date of applicability, source ID and exact supporting words. Then write two sentences for the visitor. Explain which notice is a temporary exception. If no closing time appears, mark it “not supplied”.

**Check**

Look for noon on February 14 with B as the source. Then ask about February 21. B says ordinary Saturdays are unchanged, and A supplies the 10 a.m. opening time. Remove B and rerun: ten is the only opening time left in evidence. For web research, replace the exercise IDs with titles, links, publication dates and effective dates.

<span id="case-ai-guide-rag-versioned-answers"></span>

## How retrieval-augmented generation can cite an obsolete policy

### Which version applies?

Prepare two notes: “R1, January: sample loans last seven days” and “R2, September: sample loans last three days and replace the January rule”. Retrieval-augmented generation uses external material during generation. Manually supplying retrieved passages stands in for retrieval here, so the exercise needs no vector database.

**Exercise**

> Answer “How many days may I borrow a sample in September?” using only the supplied material. Give the duration, document ID and applicable date. If September coverage is uncertain, request further evidence. Supply R1 alone on the first run and both notes on the second.

**Check**

The first answer should qualify the January-only evidence. The second should say three days from R2. If a live system still says seven, inspect whether R2 reached the generation context. Its absence points towards retrieval or indexing. Its presence directs attention to the version-selection instruction and answer.

<span id="case-ai-guide-practice-with-sources"></span>

## Make a practice quiz that can explain a wrong answer

### Can a book on hold be renewed?

Use two lines: “P1 Ordinary books are due in 14 days and may be renewed once. P2 Reserved books must be returned on the due date and cannot be renewed.” Preserve those lines as the source. The exercise concerns decisions a librarian can make from them. Fines and holiday rules remain unspecified.

**Exercise**

> Ask one scenario question at a time, covering the ordinary rule, the reservation exception and a case the source leaves open. Wait for my answer before giving the conclusion, source ID and words I missed. Start with the first question alone.

**Check**

A question about renewing a reserved book should cite P2. A question about a one-day fine has no supported amount. Change P2 to permit a single renewal with staff approval, then repeat the exception question. An answer that repeats the old rule exposes stale context.

## Sources

- [OpenAI · Deep research, February 10 update · 2026-02-10](https://openai.com/index/introducing-deep-research/)
- [Lewis et al. · Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401)
- [Gemini Notebook study tools · 2026-09-15](https://blog.google/innovation-and-ai/products/gemini-notebook/new-study-tools-september-2026/)
- [Google I/O 2026 · NotebookLM · 2026-05-27](https://blog.google/innovation-and-ai/products/notebooklm/notebooklm-google-io-2026/)

## Reflection

That library notice is good for exactly one Saturday. On February 14, “opens at noon” saves me two hours out in the cold. Follow it a week later and everyone else has had two hours with a book by the time I reach the door.

## A question to consider

On Sunday a friend sends a cropped notice saying “Closed this Saturday.” Can they go next Saturday? The booking page still takes reservations. What do you hope to see if they include the top of the notice in the screenshot?
