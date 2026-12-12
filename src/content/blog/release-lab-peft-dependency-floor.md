---
title: "Testing the dependency floor of a PEFT adapter project"
description: "PEFT 0.18.1 corrected a regression that inadvertently required Transformers 4.52 or later. Supporting an older training environment entails three different checks: resolving packages, importing them and loading the adapter."
pubDate: 2026-01-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI News", "peft"]
featured: false
draft: false
summaryZh: "PEFT 0.18.1 修正了一项回归：此前意外要求 Transformers 至少为 4.52。打算支持旧训练环境时，需要知道依赖求解、导入模块和装载适配器分别能走多远。"
---

Archive date 2026-01-10. First published here on 2026-12-12.

PEFT 0.18.1 corrected a regression that inadvertently required Transformers 4.52 or later. Supporting an older training environment entails three different checks: resolving packages, importing them and loading the adapter. [huggingface/peft v0.18.1 · 2026-01-09](https://github.com/huggingface/peft/releases/tag/v0.18.1)

## Try it in your project

Install the oldest combination your project explicitly supports in an empty environment and keep the resolved package versions. Run the import probe below. If it succeeds, load a small archived model and its matching adapter from disk. Repeat in your usual environment. Keep the failing stage alongside the exception so that missing fixture files are distinguishable from package incompatibility.

```python
import peft
import transformers

print(peft.__version__, transformers.__version__)
```

## Reflections

A successful training job usually covers the newer versions in one lock file. A stated minimum earns meaning when someone has actually exercised that end of the range.

## A question to consider

Does your compatibility promise end at import, or does it cover loading an existing adapter?
