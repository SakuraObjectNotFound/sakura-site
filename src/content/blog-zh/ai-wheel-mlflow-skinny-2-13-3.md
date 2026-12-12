---
title: "mlflow-skinny 2.13.3 · pyfunc.log_model 增加显式参数 code_paths"
description: "对照 mlflow-skinny 的 2.11.5 和 2.13.3 两份 Python 发行文件，pyfunc.log_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/mlflow-skinny/2.13.3/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.11.5 到 2.13.3 的变化

从 2.11.5 升到 2.13.3 时，先看 `mlflow.pyfunc.log_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `code_paths`, `infer_code_paths`, `streamable`, `resources`

## 对照发行文件

对照对象是 `mlflow_skinny-2.11.5-py3-none-any.whl` 与 `mlflow_skinny-2.13.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-2.11.5-py3-none-any.whl" "mlflow.pyfunc.log_model"
python inspect_ai_wheel.py "mlflow_skinny-2.13.3-py3-none-any.whl" "mlflow.pyfunc.log_model"
```

[PyPI · 2.11.5 · 2026-09-23](https://pypi.org/project/mlflow-skinny/2.11.5/#files) · [PyPI · 2.13.3 · 2026-09-24](https://pypi.org/project/mlflow-skinny/2.13.3/#files)

## 在项目里做一次回归测试

保留一条在 2.11.5 下通过的 `log_model` 调用，原样放到 2.13.3 里跑一遍。再按新签名给 `code_paths` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`mlflow.pyfunc.log_model` 在 2.13.3 新增了 `code_paths`，并给它留了默认值。我的第一条测试会沿用 2.11.5 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mlflow.pyfunc.log_model` 的参数？从 2.11.5 升到 2.13.3 后，怎样用一次测试查明 `code_paths` 是否仍由这一层决定？
