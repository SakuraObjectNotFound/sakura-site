---
title: "arize-phoenix-client 2.10.0 · SuiteState.record_run appears in the wheel"
description: "A comparison of arize-phoenix-client 2.9.0 and 2.10.0 locates a change at SuiteState.record_run. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/arize-phoenix-client/2.10.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 arize-phoenix-client 2.9.0 与 2.10.0 的 Python 源文件，本次记录定位到 SuiteState.record_run。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.9.0 with 2.10.0

The inspected source contains a definition for `phoenix.client.pytest.session.SuiteState.record_run` in 2.10.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `binding`, `record`, `start_time`, `end_time`, `passed`, `error`, `pass_annotation`, `repetition_number`, `run_evaluators`

Parameters with no declared default include `binding`, `record`, `start_time`, `end_time`, `passed`, `error`, `pass_annotation`.

## Inspect both wheels

The comparison uses `arize_phoenix_client-2.9.0-py3-none-any.whl` and `arize_phoenix_client-2.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.9.0-py3-none-any.whl" "phoenix.client.pytest.session.SuiteState.record_run"
python inspect_ai_wheel.py "arize_phoenix_client-2.10.0-py3-none-any.whl" "phoenix.client.pytest.session.SuiteState.record_run"
```

[PyPI · 2.9.0 · 2026-06-11](https://pypi.org/project/arize-phoenix-client/2.9.0/#files) · [PyPI · 2.10.0 · 2026-06-26](https://pypi.org/project/arize-phoenix-client/2.10.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `record_run`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `record_run` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.9.0 and 2.10.0, where should it check whether `record_run` is available?
