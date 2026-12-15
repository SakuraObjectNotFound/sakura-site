---
title: "mlflow-skinny 3.17.0 · FlavorBackend.generate_dockerfile adds the named parameter output_dir"
description: "A new face on the parameter list. Can your wrapper pass it through? FlavorBackend.generate_dockerfile names output_dir explicitly in mlflow-skinny 3.17.0. The 2.13.3 signature leaves it off the list."
pubDate: 2026-10-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-07", "source": "https://pypi.org/project/mlflow-skinny/3.17.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。FlavorBackend.generate_dockerfile 在 mlflow-skinny 3.17.0 明列了 output_dir，2.13.3 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "mlflow_skinny-2.13.3-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
python inspect_ai_wheel.py "mlflow_skinny-3.17.0-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
```

[PyPI · 2.13.3 · 2026-09-24](https://pypi.org/project/mlflow-skinny/2.13.3/#files) · [PyPI · 3.17.0 · 2026-10-07](https://pypi.org/project/mlflow-skinny/3.17.0/#files)

## A regression check for your project

Find a call to `generate_dockerfile` in your tests that worked with 2.13.3. Bind its arguments against the 3.17.0 signature. Record where `output_dir` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

`mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile` requires `output_dir` in 3.17.0. The name `output_path` from 2.13.3 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile`? What test would tell you whether it still controls `output_dir` after the move from 2.13.3 to 3.17.0?
