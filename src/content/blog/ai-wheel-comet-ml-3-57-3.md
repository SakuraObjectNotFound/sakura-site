---
title: "comet-ml 3.57.3 · convert_utils.convert_list_to_string_truncated appears in the wheel"
description: "A comparison of comet-ml 3.57.2 and 3.57.3 locates a change at convert_utils.convert_list_to_string_truncated. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/comet-ml/3.57.3/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 comet-ml 3.57.2 与 3.57.3 的 Python 源文件，本次记录定位到 convert_utils.convert_list_to_string_truncated。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 3.57.2 with 3.57.3

The inspected source contains a definition for `comet_ml.convert_utils.convert_list_to_string_truncated` in 3.57.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `user_data`, `size`, `source`, `raise_on_warning`

Parameters with no declared default include `user_data`, `size`.

## Inspect both wheels

The comparison uses `comet_ml-3.57.2-py3-none-any.whl` and `comet_ml-3.57.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "comet_ml-3.57.2-py3-none-any.whl" "comet_ml.convert_utils.convert_list_to_string_truncated"
python inspect_ai_wheel.py "comet_ml-3.57.3-py3-none-any.whl" "comet_ml.convert_utils.convert_list_to_string_truncated"
```

[PyPI · 3.57.2 · 2026-03-09](https://pypi.org/project/comet-ml/3.57.2/#files) · [PyPI · 3.57.3 · 2026-03-12](https://pypi.org/project/comet-ml/3.57.3/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `convert_list_to_string_truncated`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

The 3.57.3 source contains a synchronous definition for `comet_ml.convert_utils.convert_list_to_string_truncated`. The scan found none at that path in 3.57.2. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 3.57.2 and 3.57.3, where should it check whether `convert_list_to_string_truncated` is available?
