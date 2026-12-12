---
title: "mlflow-skinny 3.17.0 · FlavorBackend.generate_dockerfile adds the named parameter output_dir"
description: "Comparing the 2.13.3 and 3.17.0 Python distributions reveals a change to FlavorBackend.generate_dockerfile. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-07", "source": "https://pypi.org/project/mlflow-skinny/3.17.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 2.13.3 和 3.17.0 两份 Python 发行文件，FlavorBackend.generate_dockerfile 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.13.3 with 3.17.0

Compare the signature of `mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile` in 2.13.3 and 3.17.0. Start with the arguments your application passes by name.

- New named parameters · `output_dir`, `install_java`, `base_image`
- Names found only in the earlier definition · `output_path`, `enable_mlserver`
- New names without a default · `output_dir`
- Names formerly required in the definition · `output_path`, `install_mlflow`, `mlflow_home`, `enable_mlserver`

## Inspect both wheels

The comparison uses `mlflow_skinny-2.13.3-py3-none-any.whl` and `mlflow_skinny-3.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-2.13.3-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
python inspect_ai_wheel.py "mlflow_skinny-3.17.0-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
```

[PyPI · 2.13.3 · 2026-09-24](https://pypi.org/project/mlflow-skinny/2.13.3/#files) · [PyPI · 3.17.0 · 2026-10-07](https://pypi.org/project/mlflow-skinny/3.17.0/#files)

## A regression check for your project

Find a call to `generate_dockerfile` in your tests that worked with 2.13.3. Bind its arguments against the 3.17.0 signature. Record where `output_dir` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `output_dir` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `output_dir`? What should happen if it reaches `generate_dockerfile` without that value?
