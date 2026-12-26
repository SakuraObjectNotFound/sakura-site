---
title: "Where can you use Gemini Helium for free?"
description: "Automatic selection in Gemini and a named API call work differently. A sample refund ticket shows what to check before you pay."
pubDate: "2026-12-19"
updatedDate: "2026-12-26"
firstPublished: "2026-12-19"
ai: {"kind": "news", "eventDate": "2026-12-18", "source": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/", "publisher": "Google"}
tags: ["AI News", "Google", "Gemini"]
featured: false
draft: false
summaryZh: "在 Gemini 应用里等系统选模型，还是在 API 里指定模型？用一张退款工单算清两种入口的区别。"
---

A colleague sees that Google’s new model is free and wants to send it a backlog of support tickets. Before touching the backlog, try one fictional ticket. The word *free* describes two different routes to the model.

[Google’s English announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) is dated 18 December. The [Chinese edition](https://china.googleblog.com/2026/12/gemini-helium.html) carries the following day’s date. Google positions Gemini Helium for high volumes of work, including tasks delegated by coding assistants.

## Trying it in the Gemini app

A footnote in the Chinese announcement explains that the app can automatically select Helium for suitable prompts from free users. If a test depends on a specific model, check whether the interface identifies what handled the request. A model naming itself in a reply tells you little about routing.

Try this ticket.

> I placed my order yesterday. Today the same item costs 30 yuan less. Can I get the difference back? Please leave my order in place. Return only the request, the action I ruled out and the evidence you still need.

Look for three things. The buyer wants a price adjustment. Cancellation is off the table. The applicable price protection policy still needs checking. A speedy promise of a refund fails the test.

## Checking the API tier

At launch the [Gemini API pricing table](https://ai.google.dev/gemini-api/docs/pricing#gemini-helium) lists standard input and output for `gemini-helium` as free on the free tier. Check model access, billing tier and [active limits](https://ai.google.dev/gemini-api/docs/rate-limits) for the project in AI Studio. A second key on the same project shares its limits. Search grounding has separate restrictions. The table also indicates that free-tier data can be used to improve products. Stick to fictional tickets for this exercise.

Now price the same test on the standard paid tier. Assume 2,000 input tokens and 400 billable output tokens including thinking. At the launch rates of $1.50 and $7.50 per million respectively, that comes to `$0.003 + $0.003 = $0.006` per call, or about $6 for a thousand. This estimate excludes retries, extra tools and discounts. A $3 budget at this usage pays for 500 calls. Check the project limits separately to estimate how many can finish in a minute.

## Reflections

In this example, 2,000 input tokens and 400 billable output tokens each account for half the bill. Those 400 include thinking. I’d run the same tickets with shorter explanations to see how much that actually saves. The first thing I’d check is whether the instruction “Please leave my order in place” survived.

## A question to consider

The customer changes the request to “Cancel only if you can’t match the price.” What would you record now, and what should wait until you have checked the policy?
