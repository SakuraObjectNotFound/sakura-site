---
title: "What changed in a model upgrade, from tokens to reused computation"
description: "Control tokenisation, trainable parameters and inference work in separate experiments."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "transformers", "peft", "AI Research"]
draft: false
summaryZh: "将分词变化、可训练参数和推理计算拆成不同的对照实验。"
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://arxiv.org/abs/2612.03907v1", "publisher": "arXiv"}
---
Freeze weights to compare token IDs, then pin input for one training update. Finally hold both constant to compare the history used at inference. Replacing the tokenizer, adapter and attention implementation together leaves a wrong answer with three plausible causes.

Try two sample logs. Both inputs end with the same space. The old input IDs are `[2, 31, 47, 9]` and the new ones are `[2, 31, 47, 88, 9]`. These IDs are invented for the exercise. The first three match. At the fourth, look up the corresponding span of the source text. Hold off on labelling 88 a space. Remove the trailing space and record a second run in both environments.

Section dates refer to the 2026 announcement or paper version. The exercises are our own proposals for testing the ideas on specific tasks.

<span id="case-ai-release-transformers-v5-0-0"></span>

## 01-26 · A tokenizer regression check for Transformers 5

The January 26 release of version 5.0.0 changed tokenization and weight loading. A service can start successfully while handing its model a different sequence of IDs for the same text.

### A trailing space

Keep an accented word, a mixed Chinese-English sentence and a sentence ending in a space. Pin the model revision and record input IDs, attention masks, special tokens and decoded strings in each environment.

Include a sentence with a trailing space. Save token IDs and decoded text to separate tokenisation changes from whitespace cleanup.

<span id="case-ai-release-peft-v0-19-0"></span>

## 04-14 · Designing a controlled comparison for GraLoRA

PEFT 0.19.0 introduced GraLoRA on April 14. It applies low-rank adaptation to smaller blocks of a base weight. The same rank can therefore imply different trainable-parameter budgets.

### Control the parameter count

Fix the base model, sample order and training-token budget. Record target matrix shapes, block layout and total trainable parameters before running a parameter-matched comparison. Save peak memory and training tokens per second.

Record trainable parameter counts for both adapters. Additional capacity could otherwise look like a benefit of grouping.

<span id="case-ai-release-peft-v0-22-0"></span>

## 11-19 · Checking which columns change during PaCA fine-tuning

PEFT 0.22.0 added PaCA on November 19. It adapts selected input columns of pretrained weights. Update locations and memory measurements answer different experimental questions.

### Measure changes by column

Fix the seed, target layer and column budget on a small model. Save the target matrix before and after one step, count changes by column, then measure peak memory at the same batch size and sequence length using identical inputs.

Sum absolute weight changes by column. Frozen columns should stay at zero. A selected column can show zero change too. In one step of plain gradient descent with no momentum or weight decay, a zero gradient leaves the column unchanged. Check the recorded selection before inferring which columns were eligible.

<span id="case-ai-research-2606-13392"></span>

## 06-11 · How MiniMax Sparse Attention selects blocks to read

Sparse attention selects positions for computation. This text test is inspired by MiniMax. A correct deadline alone cannot reveal which blocks the model selected.

**Move an answer across a block boundary**

Put “The return window is” and “seven days from delivery” in the same block of a test manual. Add padding at the start until the sentence straddles two blocks.

Keep the question and answer fixed. If you have block selection logs, check for both pieces. With only the final responses, record any difference and leave the cause open until you can inspect selection.

[MiniMax Sparse Attention · arXiv v1 · 2026-06-11](https://arxiv.org/abs/2606.13392v1)

<span id="case-ai-research-2612-03907"></span>

## 12-02 · How Recurloop reuses computation across layers and tokens

Recurloop raises a question of computational allocation. A single set of weights can be used repeatedly, so count layer calls separately from elapsed time.

**Count how often the same weights are used**

Consider a toy example with 100 generated tokens and two calls to a shared layer at each position. That makes 200 layer calls. Four passes per position bring the count to 400 with the same set of weights.

These counts describe calls alone. In a timing test, fix the input and output lengths and measure time to the first token separately from subsequent generation. That split shows where the extra work lands.

[Recurloop Transformer: Superposition Across Depth and Tokens · arXiv v1 · 2026-12-02](https://arxiv.org/abs/2612.03907v1)

## Sources

- [2026-01-26 · transformers v5.0.0](https://github.com/huggingface/transformers/releases/tag/v5.0.0)
- [2026-04-14 · peft v0.19.0](https://github.com/huggingface/peft/releases/tag/v0.19.0)
- [2026-11-19 · peft v0.22.0](https://github.com/huggingface/peft/releases/tag/v0.22.0)

## Reflection

A column that stays put through one update looks frozen. Under the conditions in this example, plain gradient descent could also leave a selected column alone if its gradient was zero. I’d save the list of selected columns. There’s only so much I can learn by staring at two identical screenshots.

## A question to consider

After removing the trailing space, both versions give `[2, 31, 47, 9]`. Which version changed, and at which position? What else would you inspect to find out what 88 represents?
