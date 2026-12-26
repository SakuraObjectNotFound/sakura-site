---
title: "Keeping blanks, zeros and missing fields distinct in AI extraction"
description: "Try seven JSON records for seats remaining and catch the Python fallback that erases a valid zero."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["Applied AI","Python","JSON","Document AI"]
featured: false
draft: false
summaryZh: "用七条 JSON 检查报名表里的剩余名额，找出 Python 默认值吞掉零的那一步。"
---

A registration sheet says there are zero places left. The assistant extracts the number correctly, yet the website says “Awaiting confirmation”. The model, API and database all agree. The display code changes the answer on the last line.

[The Dharma Field Extractor article](https://huggingface.co/blog/Dharma-AI/dharma-field-extractor) describes both open extraction and filling a supplied schema. When choosing the latter, decide what to do with each possible state. These are the rules for our particular form.

## Four destinations for one field

- A missing `seats` key prompts a check of the form revision.
- A present key with `null` remains unknown until someone fills it in.
- A non-negative integer is valid. Zero means fully booked.
- Booleans, empty strings, numeric strings and negative counts go to review.

Save as `field_states.py` and run `python field_states.py`.

```python
import json

def inspect(row):
    if "seats" not in row:
        return "missing"
    v = row["seats"]
    if v is None:
        return "unknown"
    if type(v) is int and v >= 0:
        return "known:" + str(v)
    return "review"

for raw in ['{}', '{"seats":null}', '{"seats":0}', '{"seats":false}',
            '{"seats":""}', '{"seats":"0"}', '{"seats":4}']:
    row = json.loads(raw)
    print(repr(row.get("seats") or "?"), inspect(row))
```

The first five rows print a question mark on the left, including the empty string in row five. The nonempty string `"0"` survives the fallback in row six and still goes to review. The `or` expression chooses a fallback by truth value. An absent key, null, zero and False all take that branch. On the right, row three restores `known:0` and row four goes to review.

## Give false its own test

[Python’s JSON decoding table](https://docs.python.org/3/library/json.html) maps numbers and booleans to Python types. Change `type(v) is int` to `isinstance(v, int)`. Since bool subclasses int, False passes both the type and non-negative checks. Restore the original condition and add `{"seats":-1}`. Expect review.

If the upstream contract permits numeric strings, write a separate conversion rule and retain the input alongside the conversion record. Count full, unknown and missing records again before export to locate the stage that lost the zero.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `field_states.py`

## Reflection

Zero places left is excellent information when you are about to leave home. On the screen it can disappear into the same question mark as a missing value. I would test a full event first, before a reader takes two buses to investigate the blank for us.

## A question to consider

An old form never asked about places left. A newer form asked, but the box is empty. Which one would you send back for completion?
