---
title: "Finding the first token ID that changed after an upgrade"
description: "Compare exported ID sequences with a short Python script. Catch substitutions, shortened tails and empty results, then trace each difference to the input and configuration."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["Engineering","Python","Tokenizers","Unicode"]
featured: false
draft: false
summaryZh: "用 Python 比较两批离线导出的编号，区分中间替换、末尾缩短和空序列。再把差异追溯到具体文本和配置。"
---

A tokenizer splits text into pieces called tokens and looks up an ID for each piece in its vocabulary. Suppose the old version gives `[8, 2]` for a sentence and the new one gives just `[8]`. Python’s `zip` produces a single pair, `(8, 8)`. Every pair matches. The missing ID never even enters the comparison.

## Two details in the release notes

In the [Tokenizers 1.0.0 announcement](https://huggingface.co/blog/tokenizers-v1-release), Hugging Face describes a parity study against 0.23. The reported 99.99% refers to complete encodings that produced identical ID sequences on the tested corpora. The authors also describe differences due to updated Unicode tables and list features still pending at release, including some windowing and byte-offset functionality.

For an application that highlights search hits, this gives us two acceptance questions. Does the model receive the same IDs? Can the page mark the correct span of text? Start with the IDs.

## Compare two offline exports

Try the comparison first. Save the code as `compare_ids.py` and run `python compare_ids.py` with Python 3. The `old` and `new` dictionaries already contain two sets of invented IDs. You need only the standard library.

```python
from itertools import zip_longest

def compare(before, after):
    for key in sorted(before.keys() | after.keys()):
        if key not in before or key not in after:
            print(key, "missing sample")
            continue
        pairs = zip_longest(before[key], after[key], fillvalue=None)
        for pos, (a, b) in enumerate(pairs):
            if a != b:
                print(key, pos, a, b)
                break

old = {"a": [10, 31, 2], "b": [8, 2], "c": [], "d": [17]}
new = {"a": [10, 41, 2], "b": [8], "c": [], "e": [17]}
compare(old, new)
```

Sample b contains our opening example. With `zip_longest`, the shorter list supplies `None` for the missing entry, giving us one more pair, `(2, None)`.

The line `a 1 31 41` identifies a replacement at zero-based index 1. The line `b 1 2 None` identifies a missing final ID. Valid IDs here are integers, leaving `None` available as a sentinel. Both lists for c are empty, so c prints nothing. The last two lines both report `missing sample`. Check the dictionaries to see which side is missing each key. Only the old one has d and only the new one has e.

For a real comparison, load the same tokenizer file in two isolated environments. Fix the settings for special tokens, truncation and maximum length. Give each input a stable key and export a list of integers per key.

## Follow a difference back to the text

Build a small test set around three likely faults. Keep a precomposed accented character and a letter with a combining accent as separate samples. Add a product specification containing a narrow space and a pair of headlines either side of the truncation limit. Retain raw text and escaped code points so an editor cannot silently merge visually identical cases.

The comparison reports a token index. One token can span several characters, so use the tokenizer’s offsets to locate the corresponding text. For differences at the end, check special tokens and truncation first. If highlighting fails, insert a multibyte character and record both byte and character positions. Run any failures through the actual search or classification path to count affected results.

## Reflection

Before I sign off on “identical,” I like to cheat a little. I snip off the last ID and run the comparison again. If it still gives me the all clear, I know which piece of software needs work.

## A question to consider

One extra space changes dozens of IDs downstream. Which bit of text and which IDs would you put side by side to explain the change?
