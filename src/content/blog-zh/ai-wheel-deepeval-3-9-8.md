---
title: "deepeval 3.9.8 · utils.validate_evaluate_inputs 移除显式参数 goldens"
description: "对照 deepeval 的 3.9.7 和 3.9.8 两份 Python 发行文件，utils.validate_evaluate_inputs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-26", "source": "https://pypi.org/project/deepeval/3.9.8/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.9.7 到 3.9.8 的变化

从 3.9.7 升到 3.9.8 时，先看 `deepeval.evaluate.utils.validate_evaluate_inputs` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `goldens`, `observed_callback`

## 对照发行文件

对照对象是 `deepeval-3.9.7-py3-none-any.whl` 与 `deepeval-3.9.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "deepeval-3.9.7-py3-none-any.whl" "deepeval.evaluate.utils.validate_evaluate_inputs"
python inspect_ai_wheel.py "deepeval-3.9.8-py3-none-any.whl" "deepeval.evaluate.utils.validate_evaluate_inputs"
```

[PyPI · 3.9.7 · 2026-04-14](https://pypi.org/project/deepeval/3.9.7/#files) · [PyPI · 3.9.8 · 2026-04-26](https://pypi.org/project/deepeval/3.9.8/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `goldens`，挑一个具体的值，沿着封装层追到 `validate_evaluate_inputs`。在 3.9.7 和 3.9.8 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

升级到 `deepeval 3.9.8` 时，我会先在配置字典里找 `goldens`。`deepeval.evaluate.utils.validate_evaluate_inputs` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `deepeval.evaluate.utils.validate_evaluate_inputs` 的参数？从 3.9.7 升到 3.9.8 后，怎样用一次测试查明 `goldens` 是否仍由这一层决定？
