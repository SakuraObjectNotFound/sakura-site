---
title: "From embeddings to a cited answer in one RAG query"
description: "Use a returns handbook to see what embeddings, candidate counts and retrieval-augmented generation each control."
pubDate: "2026-12-22"
updatedDate: "2026-12-27"
firstPublished: "2026-12-22"
tags: ["AI Glossary", "AI"]
draft: false
summaryZh: "拿一本退货手册看懂向量、候选数和检索增强生成各自能决定什么。"
ai: {"kind": "glossary"}
---
“I had my name engraved on a mug. It arrived yesterday and I’ve changed my mind. Can I send it back?”

Your first support ticket is about an engraved mug. A search program called a retriever finds four passages. The assistant replies, “Yes, within seven days of delivery. See A.” You open A and there are the words “seven days.” Before sending that reply, read the rest of this fictional shop’s handbook.

| ID | Handbook text |
| --- | --- |
| A | Standard mugs may be returned for a change of mind within seven days of delivery. For custom items, see the appendix. |
| B | Engraved mugs are custom items and are excluded from seven-day change-of-mind returns. |
| C | Mugs come in three gift box designs. |
| D | Edit the billing name on the order page. |

We’re checking a change of mind. Agree in advance that a complete answer needs both the general rule A and the exception B. The handbook says nothing about defects. Those need a separate enquiry.

<span id="case-ai-glossary-what-is-an-embedding"></span>

## How “send it back” can lead to a returns policy

A search system can encode a question and each passage as lists of numbers called vectors or embeddings. Compatible encoders let you compare them in the same space. The numbers below are made up for hand calculation. They illustrate ranking, with no claim about what a particular model learned.

Take `(2, 1)` as the question vector. We’ll use a dot product. Multiply matching entries and add the products. Passage A has vector `(3, 1)`, so it scores `2×3 + 1×1 = 7`. Higher scores come first. Cover the last column and work out the other three scores.

| Passage | Example vector | Score |
| --- | --- | ---: |
| A | (3, 1) | 7 |
| C | (2, 2) | 6 |
| D | (1, 2) | 4 |
| B | (1, 1) | 3 |

The very passage that settles the customer’s question comes fourth. The gaps between scores tell you little about which rule covers an engraved mug.

[Sentence-BERT · 2019-08-27](https://arxiv.org/abs/1908.10084v1)

<span id="case-ai-glossary-retrieval-k"></span>

## Which evidence survives a two-passage limit?

Here the k in top-k counts passages. Cover everything below the second row. You have A and C. Of the two passages returned, only A is on our evidence list. Of the two passages we needed, A and B, only A came back.

| Cutoff | Returned | Precision, share of results relevant | Recall, share of required evidence found |
| --- | --- | --- | --- |
| Top 2 | A, C | 1/2 | 1/2 |
| Top 4 | A, C, D, B | 2/4 | 2/2 |

Precision stays the same. The second set contains something the first lacks, the rule for the engraved mug in the customer’s hand.

The same shop needs a shipping quote. Switch to a new stack of documents and look for two charges. In the experiment below, move the passage count from 2 to 3 and then 4. Which extra passage earns its place? The experiment shows recall first, while the table above starts with precision. Write down the last charge you found. You can leave the coding exercises for later.

<span id="case-ai-glossary-rag-with-receipts"></span>

## Trace the answer back to the handbook

Back to the engraved mug. Retrieval-augmented generation (RAG) supplies the retrieved text to a model as it writes a reply. Cover the passages the model didn’t receive. Write one sentence to the customer using the instruction below. To check with an assistant, start a fresh conversation each time with the customer’s question, the instruction and just the specified passages.

> Answer using only the attached handbook. Quote the passage that determines your answer and give its ID. If the appendix is missing, say what you still need.

Start with A and C. A reasonable reply is “A says, ‘For custom items, see the appendix.’ Could you supply the appendix so I can check the terms for engraved mugs?” The missing appendix could change the answer either way.

Now read all four. A supported reply is “A covers standard mugs. Yours has a name engraved on it, and B says, ‘Engraved mugs are custom items and are excluded from seven-day change-of-mind returns.’” Read B again. It never says the mug can’t be returned under any circumstances.

Finally, keep four search hits but drop B from the text you send. Write down three things separately. Search found A, C, D, B. The assistant received A, C, D. What did the reply cite? If the assistant asks for the appendix, check where the last passage disappeared as the request was assembled. A higher k might do nothing to bring it back.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

## Reflection

By the time I see “seven days”, my cursor is hovering over the next ticket. Then I catch the end of the line about custom goods. The customer’s name is engraved on that mug. However well I know the seven-day rule, I still have to turn to the appendix.

## A question to consider

B still ranks fourth and all four passages reach the assistant. It cites only A and says the engraved mug qualifies. Which sentence would you point to when asking for a correction? Would you change k first?
