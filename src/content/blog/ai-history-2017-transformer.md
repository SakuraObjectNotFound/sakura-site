---
title: "Which wait did the 2017 Transformer remove from translation?"
description: "Read Tables 1 and 2 of Attention Is All You Need. Work out attention over two positions, mask one and see why parallel training still allows stepwise generation."
pubDate: "2026-12-27"
ai: {"kind": "guide", "topic": "history"}
tags: ["AI", "Transformer", "History"]
featured: false
draft: false
summaryZh: "读《Attention Is All You Need》的表 1 和表 2。用两个位置手算一次注意力，再遮住一个位置，看训练可以并行和翻译仍要逐步生成怎样同时成立。"
---

Give six people one card each. In order the cards read “That little cat has fallen asleep.” Person six needs a number from person one. If each person may hear only the person immediately to their left, the number has to travel five times. Let everybody see everybody else's card and person six can read it as soon as person one holds it up.

Now for an argument. Does the second arrangement save work?

For person six alone it takes a glance. But require everybody to score every card, including their own, and there are thirty-six scores on the table. Put sixty people in line and you get 3,600. A famous paper from 2017 put these two ways of counting work in the same table.

## Turn to Table 1 first

One common approach to machine translation at the time used a recurrent neural network to read a sentence in order. Computing the state at one position required the state from the previous position. Machines could work on many sentences together while the wait along any one chain remained. Translation models already used attention so the part producing a translation could look back at different parts of the source.

Vaswani and colleagues asked whether they could also remove recurrence from the way positions connect inside the encoder and decoder. The Transformer used self-attention to exchange information directly between positions in the same sequence. Table 1 separates per-layer computation, operations that must happen in sequence and the longest path information travels. Our game of telephone illustrates the path. Scoring every card illustrates the part of the work that grows with the square of the sequence length. Neither times an actual machine.

## Score two cards

Shrink the example to one attention head and two positions. Each position derives three things from its representation. A query asks a question, a key offers a match and a value carries content to pass along. Follow just one query. The numbers below are invented for a calculator exercise.

|Position|Key with two components|Value reduced to one number|
|---|---|---|
|A|1, 0|10|
|B|0, 1|40|

Take the square root of two and zero as the query components. Multiply corresponding components with A's key and add. You get the square root of two. With B you get zero. Following the paper, divide both scores by the square root of the key dimension. There are two dimensions, so the results come out to one and zero.

Now apply softmax. The exponential function on your calculator gives about 2.718 for one and exactly one for zero. Divide each by their sum. The weights are about 0.731 and 0.269. Multiply ten by the first and forty by the second, then add. You get about 18.07, even if you carry a few more decimals. Pause over B for a second. It scored zero and still got nearly thirty percent of the weight.

Suppose we're decoding and B is in the future, outside the allowed view. Would setting B's score to zero help? It was already zero. The paper assigns negative infinity to disallowed scores before normalization. That makes B's weight zero. A gets the entire weight and the output goes back to ten.

The actual model combines outputs from several heads. The authors also supplied positional information so the model could tell order from more than the contents of the cards. Our 18.07 is a weighted result with several steps to go before a translated word can be selected from a vocabulary.

Now make both values ten and leave the keys and query alone. Whatever weight B gets, the result is ten. Checking just this output could fool you into thinking a mask worked. Hand forty back to B and see whether the result moves with it. Different values on the two cards make all the difference to this test.

## The whole translation exists during training

Take a bilingual book and cover the last three words of the translation. Practice guessing the next word. Your neighbor covers the last two words and practices too. The teacher has the complete text and can prepare different covers for everybody in advance. Shifting the target sequence by one position and applying a mask lets the machine practice many positions at once. When a new letter arrives for translation, the text needed for the next step has yet to be written. Autoregressive decoding in the original paper still proceeds step by step.

Table 2 reports 27.3 BLEU for the base model and 28.4 for the big model on WMT 2014 English to German. The authors report about three and a half days of training on eight P100 GPUs for the big model. BLEU uses overlap between fragments of machine and reference translations, among other factors. A score of 28.4 doesn't mean 28.4 percent of sentences were right. Nor does the table time our six cards. Before extending the experiment to long documents, double the length and look at the size of the score sheet.

## Sources

- [Vaswani et al., Attention Is All You Need, section 3.2 and Tables 1 and 2](https://arxiv.org/pdf/1706.03762)
- [Papineni et al., Bleu: a Method for Automatic Evaluation of Machine Translation](https://aclanthology.org/P02-1040/)

## Reflections

I nearly crossed out forty as soon as I saw a zero in B's column. A counterexample that takes a few calculator taps sticks with me far longer than an instruction to mask correctly. Next time a paper insists on negative infinity, I'll look at the operation that follows it.

## A question to consider

Add a third position C with B's exact key and value. Allow all three positions and keep the query. What happens to A's weight? How much do B and C get together? If someone duplicates a sentence in an input, what does this toy calculation suggest checking, and what can it tell you about the actual translation?
