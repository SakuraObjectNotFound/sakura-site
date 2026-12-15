---
title: "comet-ml 3.57.4 · ca_certs.setup_ca_certs_from_dir appears in the wheel"
description: "Which parameters did the new definition bring along? comet-ml 3.57.4 defines ca_certs.setup_ca_certs_from_dir. The same path in 3.57.3 has no matching definition."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/comet-ml/3.57.4/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "多出来的定义带了哪些形参来报到？comet-ml 3.57.3 → 3.57.4，新版源码里找到了 ca_certs.setup_ca_certs_from_dir，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 3.57.3 with 3.57.4

The inspected source contains a definition for `comet_ml.connection.ca_certs.setup_ca_certs_from_dir` in 3.57.4. The corresponding path in the other wheel has no matching definition.

Named parameters: `dir_path`

Parameters with no declared default include `dir_path`.

## Inspect both wheels

The comparison uses `comet_ml-3.57.3-py3-none-any.whl` and `comet_ml-3.57.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "comet_ml-3.57.3-py3-none-any.whl" "comet_ml.connection.ca_certs.setup_ca_certs_from_dir"
python inspect_ai_wheel.py "comet_ml-3.57.4-py3-none-any.whl" "comet_ml.connection.ca_certs.setup_ca_certs_from_dir"
```

[PyPI · 3.57.3 · 2026-03-12](https://pypi.org/project/comet-ml/3.57.3/#files) · [PyPI · 3.57.4 · 2026-04-29](https://pypi.org/project/comet-ml/3.57.4/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

The 3.57.4 source contains a synchronous definition for `comet_ml.connection.ca_certs.setup_ca_certs_from_dir`. The scan found none at that path in 3.57.3. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 3.57.3 and 3.57.4, where should it check whether `setup_ca_certs_from_dir` is available?
