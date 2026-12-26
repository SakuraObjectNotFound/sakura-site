---
title: "Give one extracted JSON record two separate checks"
description: "The note lists a date and a task. The JSON also names a volunteer. Check the format, then ask where that person came from."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
summaryZh: "便条上只有日期和事项，JSON 里怎么多了个负责人？先验格式，再追问这人从哪儿来的。"
updatedDate: "2026-12-26"
---

## A record without an assigned owner

A note says “Update prices on Friday. Owner undecided.” Give it two fields, `action` for the task and `owner` for the person. In JSON the field name to the left of the colon is called a key. Its value goes on the right. Both keys must be present. Use `null` while the owner is undecided.

- A　`{"action":"update prices","owner":"Lee"}`
- B　`{"action":"update prices","owner":null}`

Inspect the structure alone. Both fields are present and the owner can be a string or `null`, so both pass. Now read the note. Where did Lee agree to take this on? Only B passes. Change the note to “Lee confirmed as owner” and score again.

## Locate the failure in four candidate records

Encode the action as `update prices` and allow exactly two fields. A reviewer reads the note independently and supplies the expected owner. Python’s `None` represents pending. Taking the expected value from the model being tested would defeat this comparison.

Save the example as `owner_test.py` and run `python owner_test.py` under Python 3.13. All four inputs are valid JSON. Syntax errors can be caught separately during parsing.

```python
import json

def inspect(raw, expected_owner):
    row = json.loads(raw)
    if not isinstance(row, dict) or set(row) != {"action", "owner"}:
        return "shape"
    owner = row["owner"]
    if not isinstance(row["action"], str):
        return "shape"
    if owner is not None and not isinstance(owner, str):
        return "shape"
    if row["action"] != "update prices" or owner != expected_owner:
        return "evidence"
    return "pass"

samples = [
    ('{"action":"update prices"}', "shape"),
    ('{"action":"update prices","owner":42}', "shape"),
    ('{"action":"update prices","owner":"Lee"}', "evidence"),
    ('{"action":"update prices","owner":null}', "pass"),
]
for raw, expected in samples:
    result = inspect(raw, None)
    assert result == expected
    print(result)
assert inspect(samples[2][0], "Lee") == "pass"
assert inspect(samples[3][0], "Lee") == "evidence"
```

```text
shape
shape
evidence
pass
```

The first record omits a key. The second supplies a number for a name. The third invents a confirmed assignment. Only the fourth preserves the pending state and fits the contract. The final two assertions change only the reviewer’s expectation and check that the verdict follows the evidence.

## A note that defeats a name search

Try “Lee will request quotes. Nobody owns the price list update yet.” Lee appears, but the update remains unassigned. Add this to the pending set and ask which action the name qualifies. If one person can own several tasks, annotate each action separately. A search for a matching name cannot establish ownership.

The program compares labelled examples. A reviewer still has to establish facts for unseen text. Separate parsing, structure and evidence failures to decide when to change the interface or add review. The example assumes valid JSON. Omit a closing brace and `json.loads` raises `JSONDecodeError`. For batch scoring, catch that exception around each call to `inspect`, record a parse failure and continue with the next row.

[Python JSON module](https://docs.python.org/3.13/library/json.html)

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI Practice Lab](/ai/lab/)

## Reflections

The note says the owner is undecided, so a neatly completed form makes me look twice. Where did that name come from? I’d check the structure and the source separately. A tidy form can’t volunteer a colleague to update the price list on Friday.

## A question to consider

The note says “Sales will follow up,” but the owner field calls for a person’s name. How would you write the `owner` key and its value while you wait for a name? Whom would you ask?
