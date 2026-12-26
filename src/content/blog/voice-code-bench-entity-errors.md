---
title: "One wrong letter sends a parcel to the wrong building"
description: "Voice Code Bench adds a score for critical values. Three delivery transcripts show how the same word error rate can lead to different outcomes."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"news","eventDate":"2026-12-02","source":"https://huggingface.co/blog/voice-code-bench","publisher":"Hugging Face"}
tags: ["AI News","ASR","Hugging Face","Evaluation"]
featured: false
draft: false
summaryZh: "Voice Code Bench 把参数、路径和编号这类关键值单独计分。用三份听写稿算一算，整句错词率会漏掉什么。"
---
A courier says eight words over the phone.

> Please leave parcel seven at building B today.

Three transcripts each get one word wrong. Lowercase the letters, strip the final punctuation and split on spaces. The table shows the only substitution in each transcript.

| Substitution | Word error rate | Both parcel and building correct? |
| --- | --- | --- |
| please → kindly | 1/8 | Yes |
| seven → eleven | 1/8 | No |
| B → D | 1/8 | No |

The last two errors send someone to the wrong building or the wrong parcel. Word error rate, or WER, counts substitutions, deletions and insertions and divides their sum by the reference word count. All three transcripts score 12.5%.

## When seven and 7 mean the same thing

On 2 December, Hugging Face added [Voice Code Bench](https://huggingface.co/blog/voice-code-bench) to its short-form English evaluation. The dataset covers 300 human recordings with 1,482 annotated values, including command-line flags, paths and phone numbers. A separate entity score uses a fixed model checkpoint to judge whether the target value can be recovered. Spelling out a flag clearly can convey the same information as typing it.

Whisper large-v3 and NVIDIA Parakeet TDT 0.6B v3 both had WERs near 10% on the benchmark. Their Entity Match scores were 87.31% and 78.81%, a gap of 8.50 percentage points. A team handling addresses in Mandarin would need recordings of its own to check how that finding transfers.

## Count complete deliveries too

The courier example has three transcripts of the same utterance and two critical fields per transcript. Four of six fields are right, giving 66.7% field accuracy. A dispatch system that requires both fields to be right can accept just one of the three orders. This extra order-level measure comes from our hand-scored example.

For another batch, ask several speakers to read out buildings B, D and P. Identify the letters people mix up most often. Try a short read-back such as “Building B, parcel seven. Is that right?” Count corrections before deciding which fields merit an extra question.

## Reflection

The transcript turns please into kindly. Full marks for manners and a whole eighth off for accuracy. Waiting downstairs for my parcel, I might never notice a missing please. From building B I’d miss every polite word the courier called out at building D.

## A question to consider

Put both critical errors in the second transcript, “parcel eleven, building D.” The other two get both identifiers right. Four of the six fields still match. How many transcripts can go straight to dispatch now?
