---
title: "Test an old Python call against a new signature"
description: "Bind one Python call to three versions of a function signature to decide which upgrades need integration tests."
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["Python", "AI Tooling", "Testing"]
draft: false
featured: false
ai: {"kind": "guide", "topic": "connections"}
summaryZh: "把一组 Python 参数分别绑定到三个版本的函数签名上，筛出需要进一步跑集成测试的调用。"
---
An [accelerate release record](/labs/ai-wheel/?case=ai-wheel-accelerate-1-13-0) shows a new parameter called `cpu_offload`. Two pieces of evidence help you judge the impact on your job. Find the arguments your code actually supplies and the default used when the new parameter is omitted.

## Start with a binding test

These three local functions model changes to a signature. The names and defaults are illustrative. Save the code as `bind_test.py` and run `python bind_test.py` with Python 3.10 or later. The `demo/` directory need not exist. `bind` only checks whether the arguments fit the signature.

```python
from inspect import signature

def old(path): pass
def optional(path, *, cache=True): pass
def required(path, *, cache): pass

for fn in (old, optional, required):
    try:
        signature(fn).bind("demo/")
        print(fn.__name__, "OK")
    except TypeError:
        print(fn.__name__, "check arguments")
```

```text
old OK
optional OK
required check arguments
```

Expect `check arguments` on the third line. Each binding supplies just a directory name. The second signature accepts it. The third requires a value for `cache`. If your project usually calls `load(path, True)`, try adding `True` as a second positional argument. Parameters after the star require a keyword.

Try two more versions of the arguments to `bind` inside the loop. Start from the original script each time. A pass here means the arguments fit the signature.

| Arguments to bind | old | optional | required |
| --- | --- | --- | --- |
| `"demo/"` | Pass | Pass | Missing cache |
| `"demo/", True` | Too many positional arguments | Too many positional arguments | Too many positional arguments |
| `"demo/", cache=True` | Unexpected cache | Pass | Pass |

The second row caught my eye. Both newer functions have a second parameter, but the star puts it on the keyword-only side of the signature. All three bodies contain only `pass`. These tests never read a file.

## Check the actual wheels

Use the two commands in the release record to inspect the downloaded wheels. Note the module path, keyword parameters and defaults. If a definition disappears, follow the import used by the application. The old entry point may forward calls to a different module. The inspection script reads source and metadata from the archive.

After binding succeeds, give each version the same test input in an isolated environment. Compare the saved artifact and memory use. Both require a run of the real implementation.

[PyPA · Wheel](https://packaging.python.org/en/latest/specifications/binary-distribution-format/) · [Python · Signature.bind](https://docs.python.org/3/library/inspect.html#inspect.Signature.bind)

## Rehearse a rollback

Put [two accelerate signature changes](/labs/ai-wheel/?case=ai-wheel-accelerate-1-13-0&with=ai-wheel-accelerate-1-16-0#inspect) side by side and copy the fully qualified names. The loader in 1.13.0 and the estimator in 1.16.0 sit on different call paths. They tell two separate upgrade stories.

Add one combination to the rollback test, the old package with the new configuration. Check whether `cpu_offload` saved by the new release reaches the old function. If a wrapper drops unknown arguments, the call may succeed. Measure memory on the device to see whether the setting took effect. Also try `signature(old).bind("demo/", cache=True)`. The old signature rejects the keyword. Testing in this direction tells you whether a rollback needs to revert the configuration too.

## Reflections

Before rolling back, I’d borrow a red pen and circle the `old` column in the last row of the table. The new code helpfully supplies `cache=True`. The old function has never heard of `cache`. For the actual package, I still need to test the project’s calls that pass `cpu_offload`.

## A question to consider

Now try a real file reader. The new version defaults to caching off, yet the second read of the same file is faster. What evidence in the log could convince a colleague that the application cache actually served that read?
