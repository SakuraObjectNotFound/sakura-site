---
title: "An agent found the old decision and still got it wrong"
description: "Four fictional engineering notes and a short Python exercise measure evidence retrieval, ranking and the cost of reading each result."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["Applied AI","Hugging Face","Retrieval","Python"]
featured: false
draft: false
summaryZh: "用四条虚构的工程记录和一段 Python，分开测量证据命中、证据顺序和阅读成本。"
---

The person taking over on Friday asks how long product pages stay in cache. A search for “cache” brings up Monday’s discussion. Seven days, in plain text. The team changed its mind on Tuesday.

Hugging Face’s [recall-eval](https://huggingface.co/blog/recall-eval) locates evidence in individual messages. A decision can appear in its original thread and again in a later summary. This exercise also accepts two pieces of evidence for one question. The wording of the question matters.

## Label the notes before you score the search

The cache duration here is how long a saved copy of the page can be reused. Monday proposes seven days. Tuesday approves 24 hours for product pages. Wednesday puts that setting into service. Thursday gives icons seven days.

The first question asks for the duration stated in either the approval or the deployment record. Both are acceptable evidence. Enter their IDs, Tuesday’s `m2` and Wednesday’s `m3`, in the set called `gold` before scoring. Save the second question for later.

Save the four notes and the loop together as `evidence.py` and run `python evidence.py` with Python 3. Each list contains two messages. The numbers after it give the rank of the first valid piece of evidence and the combined character count.

```python
notes = {
    "m1": "Mon: propose a seven-day cache.",
    "m2": "Tue: approve 24 hours for product pages.",
    "m3": "Wed: deploy 24 hours for product pages.",
    "m4": "Thu: seven days for icons only."
}
gold = {"m2", "m3"}
for ranking in [["m1", "m3"], ["m2", "m4"], ["m4", "m1"]]:
    rank = next((r for r, k in enumerate(ranking, 1) if k in gold), 0)
    print(ranking, rank, sum(len(notes[k]) for k in ranking))
```

## Read the results as a handover

In the first pair you need the second message to find 24 hours. The second pair opens with the approval. The last line ends in `0 62`. You read 62 characters and find no evidence. Both messages mention seven days. One covers icons and the other was a proposal. Two out of three rankings include evidence in the first two slots. Only one puts it first.

Character count is a rough measure of reading effort. A model’s token count uses a different unit. Combining a whole week into a single result could earn a hit every time and still leave the next engineer reading the entire week.

## Change one verb and score again

Now ask which message proves that the change **shipped**. Reduce `gold` to just `m3` and rerun the same rankings. The second pair now misses too. Evidence of approval and evidence of deployment answer different questions. The first ranking still hits at 2. The other two return 0. The number of rankings with a hit fell from two to one even though the retriever moved no messages.

## Reflection

Thursday. Seven days. Just enough information to fill in my handover quickly and get it wrong. Then come the words “icons only”. Even the little icon on a product page can hang around for six days longer than the page itself.

## A question to consider

At 3 p.m. on Friday someone posts “Changed to seven days” in the team chat. No other record has changed. Which record covers the product page at noon? What evidence is missing before the evening handover can say seven days too?
