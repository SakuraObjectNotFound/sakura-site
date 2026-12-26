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
After an upgrade, does the model still receive the same input for the same sentence? A tokenizer splits the text into pieces and looks up a number for each one. Start with two rows of those numbers.

Try two sample logs. Both inputs end with the same space. The old input IDs are `[2, 31, 47, 9]` and the new ones are `[2, 31, 47, 88, 9]`. These IDs are invented for the exercise. The first three match. At the fourth, look up the corresponding span of the source text. Hold off on labelling 88 a space. Remove the trailing space and record a second run in both environments.

Dates below refer to 2026 releases and papers. The example IDs, training checks and counts are exercises for this article. Check the input first, then which weights changed during training. Weights are numbers the model uses in its calculations. Finally check which material the model used and how often it repeated a calculation. Change one thing at a time so you can trace a difference.

<span id="case-ai-release-transformers-v5-0-0"></span>

## 01-26 · A tokenizer regression check for Transformers 5

The January 26 release of version 5.0.0 changed tokenization and weight loading. A service can start successfully while handing its model a different sequence of IDs for the same text.

### A trailing space

Use the same model revision in both environments. Try a word with a combining accent, mixed Chinese and English, and a sentence with a trailing space. Save the input numbers (`input_ids`), the `attention_mask` indicating which positions to attend to, any added special tokens and the text decoded from the IDs.

Put brackets around the decoded text. Compare [hello ] with [hello] and the trailing space becomes visible. If the numbers match but the bracketed strings differ, check whether decoding or display stripped whitespace.

<span id="case-ai-release-peft-v0-19-0"></span>

## 04-14 · Designing a controlled comparison for GraLoRA

PEFT 0.19.0 introduced GraLoRA on April 14. It applies low-rank adaptation to smaller blocks of a base weight. The same rank can therefore imply different trainable-parameter budgets.

### Control the parameter count

Fix the base model, sample order and training-token budget. Record target matrix shapes, block layout and total trainable parameters before running a parameter-matched comparison. Save peak memory and training tokens per second.

An adapter adds a small set of trainable parameters to the base model. If A can adjust 10,000 numbers and B can adjust 20,000, the extra 10,000 might account for a difference in scores even with the same rank setting.

<span id="case-ai-release-peft-v0-22-0"></span>

## 11-19 · Checking which columns change during PaCA fine-tuning

PEFT 0.22.0 added PaCA on November 19. It adapts selected input columns of pretrained weights. Update locations and memory measurements answer different experimental questions.

### Measure changes by column

Fix the random seed, layer and number of selected columns on a small model. Picture the weights in one layer as a table of numbers. Save it before and after a single step. If one entry in a column rises by 0.1 and another falls by 0.1, adding the changes gives zero. Adding their magnitudes gives 0.2, revealing that the column changed. Use the same batch and sequence length to compare peak memory.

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

An extra 88 in the log and an invisible space at the end of the sentence. How convenient. I’d happily introduce them as long-lost relatives. Then I notice the old input ends in a space too. Time to trim both inputs and see if 88 still shows up.

## A question to consider

Only columns 1 and 3 are selected for one step of plain gradient descent, with zero momentum and weight decay. The sums of absolute weight changes by column are 0, 0.2 and 0.5. Do you investigate column 1 or column 2 first?
