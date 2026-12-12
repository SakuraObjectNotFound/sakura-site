---
title: "mlflow-skinny 3.17.0 · FlavorBackend.generate_dockerfile 增加显式参数 output_dir"
description: "对照 mlflow-skinny 的 2.13.3 和 3.17.0 两份 Python 发行文件，FlavorBackend.generate_dockerfile 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-07", "source": "https://pypi.org/project/mlflow-skinny/3.17.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.13.3 到 3.17.0 的变化

从 2.13.3 升到 3.17.0 时，先看 `mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `output_dir`, `install_java`, `base_image`
- 旧版单有的形参 · `output_path`, `enable_mlserver`
- 新增无默认值项 · `output_dir`
- 旧版单有的无默认值项 · `output_path`, `install_mlflow`, `mlflow_home`, `enable_mlserver`

## 对照发行文件

对照对象是 `mlflow_skinny-2.13.3-py3-none-any.whl` 与 `mlflow_skinny-3.17.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-2.13.3-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
python inspect_ai_wheel.py "mlflow_skinny-3.17.0-py3-none-any.whl" "mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile"
```

[PyPI · 2.13.3 · 2026-09-24](https://pypi.org/project/mlflow-skinny/2.13.3/#files) · [PyPI · 3.17.0 · 2026-10-07](https://pypi.org/project/mlflow-skinny/3.17.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.13.3 上跑通过的 `generate_dockerfile` 调用。把原参数按 3.17.0 的签名绑定一次，查清 `output_dir` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile` 在 3.17.0 要求提供 `output_dir`，而 2.13.3 里的 `output_path` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `mlflow.models.flavor_backend.FlavorBackend.generate_dockerfile` 的参数？从 2.13.3 升到 3.17.0 后，怎样用一次测试查明 `output_dir` 是否仍由这一层决定？
