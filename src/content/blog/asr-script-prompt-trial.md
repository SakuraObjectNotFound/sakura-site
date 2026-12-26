---
title: "Does a change of prompt language preserve the door number?"
description: "Score script choice and digits separately, then design a paired prompt test with fixed recordings."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["Applied AI","Python","ASR","Prompting"]
featured: false
draft: false
summaryZh: "把转录结果中的书写体系和数字分开打分，再设计一组固定录音的提示词对照实验。"
---

In this example, a warehouse operator makes two radio calls in Arabic. The transcript should spell the word for door as `باب` and use digits 0 through 9 for the number. The operator says door nine in the first call and the transcript reads `door 9`. The second call is for door ten, but the transcript reads `باب 11`. Which error is more likely to send a driver to the wrong place?

[NVIDIA’s transcription study](https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts) explores how prompt language relates to the script used in the output. [The addition of two English accents to the Open ASR leaderboard](https://huggingface.co/blog/open-asr-leaderboard-liva) also raises a sampling question. Whose voices are represented? We start by testing a scoring method on four invented outputs.

## Give each error a column

The reference door numbers are 7, 8, 9 and 10. The first check flags English letters. The second requires exactly the expected digit sequence. The repairs are quite different.

Save as `script_trial.py` and run `python script_trial.py`.

```python
import re

def count(text):
    return len(re.findall(r"[A-Za-z]", text))

outputs = {
    "A": ["باب 7", "باب 8", "door 9", "باب 10"],
    "B": ["باب 7", "باب 8", "باب 9", "باب 11"],
}
for key, lines in outputs.items():
    script_flags = [i for i, s in enumerate(lines, 1) if count(s)]
    number_flags = [i for i, s in enumerate(lines, 1)
                    if re.findall(r"[0-9]+", s) != [str(i + 6)]]
    print(key, script_flags, number_flags)
```

`A [3] []` flags English letters on clip three and accepts all four numbers. `B [] [4]` flags the wrong door on clip four. Counting clips with any defect gives one in four for each run. A dispatch team would check clip four first.

The script looks for ASCII letters and runs of ASCII digits. Replacing `10` with `١٠` triggers a format error even though both represent the same door number. A misspelt Arabic word can still pass. A fluent reviewer should assess the wording.

## Try your own recordings

Use recordings you made or have permission to use. Prepare a reference sheet with clip IDs, speaker groups and door numbers. Ask a bilingual colleague to write the same transcription instructions in two languages. Check the digit policy and whether translation is permitted. Run both prompts on every recording with the model, decoding settings and audio preprocessing held fixed.

Pair the results by clip ID. List clips that fail only under A and only under B. Check the breakdown by speaker so that repeated clips from one voice do not inflate the evidence about different speakers.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `script_trial.py`

## Reflection

Both transcripts lose a quarter of their marks. Change `door` back to `باب` in A and the driver is still at gate 9. Change 11 to 10 in B and that single character costs the driver another trip. B goes to the front of my queue.

## A question to consider

This warehouse has a gate 01 and a gate 1. The transcript says `باب ٠١`, where `٠١` stands for `01`. If the system stores that number as an integer and then turns it back into text, which gate will the driver see? How could you keep the leading zero?
