---
title: "mlflow-skinny 3.12.1 · pyfunc.save_model 增加显式参数 uv_project_path"
description: "对照 mlflow-skinny 的 3.8.2 和 3.12.1 两份 Python 发行文件，pyfunc.save_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/mlflow-skinny/3.12.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.8.2 到 3.12.1 的变化

从 3.8.2 升到 3.12.1 时，先看 `mlflow.pyfunc.save_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `uv_project_path`, `uv_groups`, `uv_extras`

## 对照发行文件

对照对象是 `mlflow_skinny-3.8.2-py3-none-any.whl` 与 `mlflow_skinny-3.12.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.8.2-py3-none-any.whl" "mlflow.pyfunc.save_model"
python inspect_ai_wheel.py "mlflow_skinny-3.12.1-py3-none-any.whl" "mlflow.pyfunc.save_model"
```

[PyPI · 3.8.2 · 2026-12-10](https://pypi.org/project/mlflow-skinny/3.8.2/#files) · [PyPI · 3.12.1 · 2026-12-11](https://pypi.org/project/mlflow-skinny/3.12.1/#files)

## 在项目里做一次回归测试

保留一条在 3.8.2 下通过的 `save_model` 调用，原样放到 3.12.1 里跑一遍。再按新签名给 `uv_project_path` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`mlflow.pyfunc.save_model` 在 3.12.1 新增了 `uv_project_path`，并给它留了默认值。我的第一条测试会沿用 3.8.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mlflow.pyfunc.save_model` 的参数？从 3.8.2 升到 3.12.1 后，怎样用一次测试查明 `uv_project_path` 是否仍由这一层决定？
