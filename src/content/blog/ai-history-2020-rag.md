---
title: "When the 2020 RAG researchers swapped encyclopedias, how many answers changed?"
description: "Revisit two Wikipedia indexes and 82 world leaders, then score the same answer with RAG-Sequence and RAG-Token using a pair of timetables."
pubDate: "2026-12-27"
ai: {"kind": "guide", "topic": "history"}
tags: ["AI", "RAG", "History"]
featured: false
draft: false
summaryZh: "重看两版维基百科与 82 位领导人的实验，再用两张时刻表算出 RAG-Sequence 和 RAG-Token 给同一句话的不同分数。"
---

If you gave a trained question-answering machine an older encyclopedia, would it travel back in time with the books?

In 2020 Lewis and colleagues tried something along those lines. They attached two Wikipedia indexes in turn to the same model, one from December 2016 and the other from December 2018. They selected offices where the person in charge had changed during the interval, compiling a list of 82 world leaders. The questions were straightforward. Who holds this office?

After the swap, how much influence would the names the machine had already learned still have?

## Read four numbers across and down

Here are the authors' reported accuracies from the index replacement experiment. Change the index down the rows and the year of the answer key across the columns.

|Index supplied|Marked against 2016|Marked against 2018|
|---|---|---|
|December 2016|70%|4%|
|December 2018|12%|68%|

With the old answer key, changing to the newer index takes the score from seventy percent to twelve. With the new key, the direction reverses. The books clearly make a difference. Matching the year still leaves plenty of errors. How many individual answers actually went from the old name to the new one? These aggregates lack the paired records. Subtracting twelve from seventy won't tell you.

There was good reason to try this. A language model can store facts in learned parameters. Locating a single fact or editing one appointment after a change of office is another matter. Retrieval systems could already find material elsewhere. The paper explored training a system in which a generator could cooperate with a retriever backed by a replaceable collection.

## How 21 million passages reach a writer

The main experiments used a December 2018 snapshot of English Wikipedia. The authors cut articles into nonoverlapping hundred-word passages, about 21 million in all. Following the dense passage retrieval approach, they computed vectors for the passages and indexed them. At question time a separate vector represents the query. Vector matching selects a few top passages. The generator, BART, reads the question joined to a candidate passage.

A practical training choice deserves attention. The researchers updated the query encoder and generator while holding the document encoder and index fixed. They didn't have to recompute 21 million passages after every update. If your picture of retrieval today is several passages pasted into one prompt, you might miss the two calculations the original paper compared.

An index alone can’t resolve every question. Two readers ask “Who is the director?” One is cataloging old records and the other is printing a badge for today’s guest. Without a date the retriever gets identical text. The names the readers want could be three directors apart.

## Lay out two timetables

Suppose a station search turns up timetables A and B with retrieval weights of 0.6 and 0.4. Score the proposed answer “East Gate, nine.” Treat it as two tokens for this exercise and score only those two steps, leaving aside the end of the sentence. All probabilities here are invented.

|Timetable|Write East Gate first|Write nine given East Gate|
|---|---|---|
|A|0.9|0.2|
|B|0.3|0.8|

RAG-Sequence follows A for both steps and gets 0.9 × 0.2. Follow B for both and get 0.3 × 0.8. Combine the two using the retrieval weights.

`0.6 × 0.9 × 0.2 + 0.4 × 0.3 × 0.8 = 0.204`

RAG-Token combines contributions at each step. The first mixture gives 0.66. The second, conditional on having written East Gate, gives 0.44.

`(0.6 × 0.9 + 0.4 × 0.3) × (0.6 × 0.2 + 0.4 × 0.8) = 0.2904`

Expand the brackets and you'll find terms where A helps with the first step and B with the second. Both steps use the original candidates. Nobody sent the ticket clerk out to fetch fresh timetables after every word.

Here’s a quick check. If both timetables gave the second step a probability of 0.2, you could factor it out. Both calculations would reduce to 0.66 times 0.2. The gap in our example depends on which timetable favors which token at each step.

## Does the bus actually run at nine?

Add a detail. A is a weekday timetable and B covers weekends. A higher score hardly proves that a bus leaves East Gate at nine on Monday. For someone catching a bus, first check the travel date and the scope of the timetable, then match the place and time on the very same service.

Back in Table 1 of the paper, the Natural Questions test scores for exact match are 41.5 for the DPR system, 44.1 for RAG-Token and 44.5 for RAG-Sequence. Move across to WebQuestions and the last two score 45.5 and 45.2, reversing the order. Arithmetic shows why the scores for one proposed answer can differ. Which method gets more questions right takes an actual test.

## Sources

- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, section 2, Table 1 and index replacement experiment](https://arxiv.org/pdf/2005.11401)

## Reflections

The thing I'd most like to borrow from this paper is the old encyclopedia. To test a system that claims to consult documents, find one that used to be valid, pair it with a date and ask a question. A system can take excellent care of current records. I'm curious who's looking after the old days.

## A question to consider

The passenger now specifies Monday. Exclude the weekend timetable, setting A's weight to one and B's to zero. Will the two methods still give different scores? What else on the timetable would you need to give the passenger a source they could check?
