---
title: "mlflow-skinny 3.11.1 · pyfunc.log_model 增加显式参数 uv_project_path"
description: "pyfunc.log_model 在 mlflow-skinny 3.11.1 明列了 uv_project_path，3.10.1 的签名没列这一项。给参数表拍张前后对比照，这个名字很抢镜。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/mlflow-skinny/3.11.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.10.1 到 3.11.1 的变化

从 3.10.1 升到 3.11.1 时，先看 `mlflow.pyfunc.log_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `uv_project_path`, `uv_groups`, `uv_extras`

## 对照发行文件

对照对象是 `mlflow_skinny-3.10.1-py3-none-any.whl` 与 `mlflow_skinny-3.11.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.10.1-py3-none-any.whl" "mlflow.pyfunc.log_model"
python inspect_ai_wheel.py "mlflow_skinny-3.11.1-py3-none-any.whl" "mlflow.pyfunc.log_model"
```

[PyPI · 3.10.1 · 2026-03-05](https://pypi.org/project/mlflow-skinny/3.10.1/#files) · [PyPI · 3.11.1 · 2026-04-07](https://pypi.org/project/mlflow-skinny/3.11.1/#files)

## 在项目里做一次回归测试

保留一条在 3.10.1 下通过的 `log_model` 调用，原样放到 3.11.1 里跑一遍。再按新签名给 `uv_project_path` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`mlflow.pyfunc.log_model` 在 3.11.1 新增了 `uv_project_path`，并给它留了默认值。我的第一条测试会沿用 3.10.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mlflow.pyfunc.log_model` 的参数？从 3.10.1 升到 3.11.1 后，怎样用一次测试查明 `uv_project_path` 是否仍由这一层决定？
