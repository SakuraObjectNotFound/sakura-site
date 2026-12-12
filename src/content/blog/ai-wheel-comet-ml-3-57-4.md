---
title: "comet-ml 3.57.4 · ca_certs.setup_ca_certs_from_dir appears in the wheel"
description: "A comparison of comet-ml 3.57.3 and 3.57.4 locates a change at ca_certs.setup_ca_certs_from_dir. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/comet-ml/3.57.4/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 comet-ml 3.57.3 与 3.57.4 的 Python 源文件，本次记录定位到 ca_certs.setup_ca_certs_from_dir。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `comet_ml.connection.ca_certs.setup_ca_certs_from_dir` in 3.57.4. The corresponding path in the other wheel has no matching definition.

Named parameters: `dir_path`

Parameters with no declared default include `dir_path`.

## How to check the evidence

The comparison uses `comet_ml-3.57.3-py3-none-any.whl` and `comet_ml-3.57.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.57.3-py3-none-any.whl" "comet_ml.connection.ca_certs.setup_ca_certs_from_dir"
python inspect_ai_wheel.py "comet_ml-3.57.4-py3-none-any.whl" "comet_ml.connection.ca_certs.setup_ca_certs_from_dir"
```

[PyPI · 3.57.3 · 2026-03-12](https://pypi.org/project/comet-ml/3.57.3/#files) · [PyPI · 3.57.4 · 2026-04-29](https://pypi.org/project/comet-ml/3.57.4/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would look up references to `setup_ca_certs_from_dir` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to ca_certs.setup_ca_certs_from_dir before release?
