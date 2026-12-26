---
title: "Why do all three probabilities change when one score moves?"
description: "Change one of three scores, calculate Softmax twice by hand and compare all three ONNX outputs."
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["ONNX", "AI Engineering", "Testing"]
draft: false
featured: false
ai: {"kind": "guide", "topic": "evaluation"}
summaryZh: "只改变三个分数中的一个，手算两轮 Softmax，再对照 ONNX 的三个输出。"
---

A retriever scores three passages `-1, 0, 1`. After a keyword is added to the middle passage, its score moves from 0 to 1. The regression log flags the first passage first. Write out the denominator before looking for an indexing error.

## Follow the arithmetic

Exponentiate the three scores and divide each result by their sum. The sum starts at about 4.08616 and rises to about 5.80444. The first numerator stays fixed while its divisor grows. With very large scores, subtract the row maximum from each score before exponentiating. The same factor scales numerator and denominator, preserving the probabilities while avoiding overflow from large positive exponents.

Python 3’s built-in `math` module is enough for this step. Save the code as `scores.py` and run `python scores.py`. The two rows show the probabilities before and after the edit. Compare their first entries before opening the ONNX example.

```python
from math import exp

for scores in [(-1, 0, 1), (-1, 1, 1)]:
    weights = [exp(x) for x in scores]
    print([round(w / sum(weights), 6) for w in weights])
```

```text
[0.090031, 0.244728, 0.665241]
[0.063379, 0.468311, 0.468311]
```

The third score also stays fixed. It now ties with the second, so the two probabilities should match. That gives us a check independent of how many decimal places the log prints.

## Match the operator output

Open the [three-value ONNX fixture](/labs/ai-onnx/?case=ai-onnx-softmax-example). The line `x[flat 1]` identifies the edited input. The line `first [0, 0]` identifies the first output difference encountered in array order. The count `changed = 3` covers the entire row.

Duplicate the original row, normalise along the last axis and change only the middle score of the first row. If the second row moves too, inspect the axis and the batch shape. This separates expected coupling within a row from interference across rows.

[ONNX · Softmax](https://onnx.ai/onnx/operators/onnx__Softmax.html)

## What if the log keeps only the winner?

The third score used to win outright. Now the second and third tie. Picking the first maximum moves the zero-based winner from 2 to 1. Picking the last leaves it at 2. Two prediction logs can disagree about whether the result changed.

Check the first row in the [two ArgMax fixtures](/labs/ai-onnx/?case=ai-onnx-argmax-keepdims-example&with=ai-onnx-argmax-keepdims-example-select-last-index#inspect). One has `[2, 1]` and the other `[2, 2]`. To isolate tie handling, use [2, 2] as the first row in both runs, keep axis 1 and toggle `select_last_index`.

## Reflections

Passage two finally catches up with passage three. I read from the left and give the prize to two. My colleague starts at the right and gives it to three. Same score sheet, right down to the sixth decimal place. Next time I’ll ask which end the judges came in at.

## A question to consider

Start again from −1, 0, 1 and add 10 to every score. Which passage wins? Before reaching for decimals, find the common factor in the numerator and denominator. Does the winning probability change?
