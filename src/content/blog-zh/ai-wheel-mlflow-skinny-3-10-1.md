---
title: "mlflow-skinny 3.10.1 · autolog.autolog 增加显式参数 disable_openai_agent_tracer"
description: "autolog.autolog 在 mlflow-skinny 3.10.1 明列了 disable_openai_agent_tracer，3.10.0 的签名没列这一项。参数表有了新面孔，看看封装层能不能把它递进去。"
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/mlflow-skinny/3.10.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.10.0 到 3.10.1 的变化

从 3.10.0 升到 3.10.1 时，先看 `mlflow.openai.autolog.autolog` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `disable_openai_agent_tracer`

## 对照发行文件

对照对象是 `mlflow_skinny-3.10.0-py3-none-any.whl` 与 `mlflow_skinny-3.10.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.10.0-py3-none-any.whl" "mlflow.openai.autolog.autolog"
python inspect_ai_wheel.py "mlflow_skinny-3.10.1-py3-none-any.whl" "mlflow.openai.autolog.autolog"
```

[PyPI · 3.10.0 · 2026-02-20](https://pypi.org/project/mlflow-skinny/3.10.0/#files) · [PyPI · 3.10.1 · 2026-03-05](https://pypi.org/project/mlflow-skinny/3.10.1/#files)

## 在项目里做一次回归测试

保留一条在 3.10.0 下通过的 `autolog` 调用，原样放到 3.10.1 里跑一遍。再按新签名给 `disable_openai_agent_tracer` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`mlflow.openai.autolog.autolog` 在 3.10.1 新增了 `disable_openai_agent_tracer`，并给它留了默认值。我的第一条测试会沿用 3.10.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.10.1 调用 `autolog` 时，省略 `disable_openai_agent_tracer` 会取什么值？你准备拿哪一项结果和 3.10.0 对照？
