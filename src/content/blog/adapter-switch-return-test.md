---
title: "Why does the previous adapter’s answer survive a switch?"
description: "Run a message through A–B–A and B–A–B to expose a cache that leaks decisions across revisions."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["Applied AI","Python","Adapters","Caching"]
featured: false
draft: false
summaryZh: "让同一条消息按 A、B、A 和 B、A、B 两个顺序走一遍，定位跨版本复用的缓存。"
---

The old rule holds a parcel. The new rule sends it. Both versions pass when started separately. On a shared service, whichever one answers first seems to make every subsequent decision.

[Granite Switch 4.1.2](https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2) and [4.1.1](https://huggingface.co/blog/ibm-granite/granite-switch-4-1-1) describe updating specialised capabilities with adapters. We replace the model with a deterministic rule to test an application response cache. The fault is deliberately introduced here.

## Specify both expected sequences

For `parcel 17` let A always return hold and B always return send. ABA should produce hold, send, hold. BAB should produce send, hold, send. Each sequence shares one cache across three calls and starts fresh.

Save as `switch_back.py` and run `python switch_back.py`.

```python
def session(shared):
    cache = {}
    def decide(version, message):
        key = message if shared else (version, message)
        if key not in cache:
            cache[key] = "hold" if version == "A" else "send"
        return cache[key]
    return decide

for shared in (True, False):
    for route in ("ABA", "BAB"):
        call = session(shared)
        print(shared, route, [call(v, "parcel 17") for v in route])
```

The `True` in the first column means the versions share a cache key. To judge the result, read the three actions that follow. ABA returns hold three times. BAB returns send three times. Including the revision in the key restores the expected sequences in the last two lines.

Order matters. If B returns hold during ABA, a faulty B implementation could explain it. Starting with B and getting send rules out a B that always returns hold. Use hit logs to locate the layer reusing the answer.

## Investigate a service

Record the requested adapter revision, the cache hit flag and the revision that produced the cached answer. Establish a baseline with response caching disabled, then replay both sequences. Clearing the cache may remove the symptom temporarily. Preserve a failing trace before doing so.

A production key may also need the base model, prompt template, tool revision and data access scope. Use an immutable release identifier if a version name can be reused. This exercise covers the application’s final answers. The inference engine may maintain separate caches.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `switch_back.py`

## Reflection

I’d be tempted to check B’s rules when I switch from A to B and hear hold again. Give B a fresh cache and the first word out of its mouth is send. I’d save the order of the calls. That one hold could have sent me looking for a bug in the wrong place.

## A question to consider

The menu still says A, but the prompt behind it has changed. What would you put on a saved answer to help decide whether to reuse it?
