---
title: "optimum 2.3.0 · quantizer.load_quantized_model 移除显式参数 max_input_length"
description: "对照 optimum 的 2.2.0 和 2.3.0 两份 Python 发行文件，quantizer.load_quantized_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/optimum/2.3.0/#files", "publisher": "optimum · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.2.0 到 2.3.0 的变化

从 2.2.0 升到 2.3.0 时，先看 `optimum.gptq.quantizer.load_quantized_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `max_input_length`

## 对照发行文件

对照对象是 `optimum-2.2.0-py3-none-any.whl` 与 `optimum-2.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "optimum-2.2.0-py3-none-any.whl" "optimum.gptq.quantizer.load_quantized_model"
python inspect_ai_wheel.py "optimum-2.3.0-py3-none-any.whl" "optimum.gptq.quantizer.load_quantized_model"
```

[PyPI · 2.2.0 · 2026-06-09](https://pypi.org/project/optimum/2.2.0/#files) · [PyPI · 2.3.0 · 2026-08-04](https://pypi.org/project/optimum/2.3.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `max_input_length`，挑一个具体的值，沿着封装层追到 `load_quantized_model`。在 2.2.0 和 2.3.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

升级到 `optimum 2.3.0` 时，我会先在配置字典里找 `max_input_length`。`optimum.gptq.quantizer.load_quantized_model` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

在 2.3.0 里重放一次 `load_quantized_model` 调用，参数 `max_input_length` 最终去了哪里？把外层封装也一起查一遍。
