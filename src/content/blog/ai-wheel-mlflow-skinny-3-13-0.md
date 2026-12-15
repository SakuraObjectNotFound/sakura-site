---
title: "mlflow-skinny 3.13.0 · FlavorBackend.generate_dockerfile adds the named parameter output_dir"
description: "This name now answers roll call in the signature. mlflow-skinny 3.13.0 adds output_dir to the named parameters of FlavorBackend.generate_dockerfile compared with 2.22.5."
pubDate: 2026-06-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-01", "source": "https://pypi.org/project/mlflow-skinny/3.13.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。mlflow-skinny 2.22.5 → 3.13.0，FlavorBackend.generate_dockerfile 新增显式参数 output_dir。"
updatedDate: 2026-12-12
---

## Comparing 2.22.5 with 3.13.0

Compare the signature of `mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile` in 2.22.5 and 3.13.0. Start with the arguments your application passes by name.

- New named parameters · `output_dir`, `install_java`
- Names found only in the earlier definition · `output_path`, `enable_mlserver`
- New names without a default · `output_dir`
- Names formerly required in the definition · `output_path`, `install_mlflow`, `mlflow_home`, `enable_mlserver`

## Inspect both wheels

The comparison uses `mlflow_skinny-2.22.5-py3-none-any.whl` and `mlflow_skinny-3.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-2.22.5-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
python inspect_ai_wheel.py "mlflow_skinny-3.13.0-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
```

[PyPI · 2.22.5 · 2026-05-12](https://pypi.org/project/mlflow-skinny/2.22.5/#files) · [PyPI · 3.13.0 · 2026-06-01](https://pypi.org/project/mlflow-skinny/3.13.0/#files)

## A regression check for your project

Find a call to `generate_dockerfile` in your tests that worked with 2.22.5. Bind its arguments against the 3.13.0 signature. Record where `output_dir` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-06/)

## Reflections

`mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile` requires `output_dir` in 3.13.0. The name `output_path` from 2.22.5 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile`? What test would tell you whether it still controls `output_dir` after the move from 2.22.5 to 3.13.0?
