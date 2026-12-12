---
title: "optimum-habana 1.20.0 · GaudiMllamaVisionEncoder.forward 移除显式参数 output_attentions"
description: "对照 optimum-habana 的 1.19.1 和 1.20.0 两份 Python 发行文件，GaudiMllamaVisionEncoder.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/optimum-habana/1.20.0/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.19.1 到 1.20.0 的变化

从 1.19.1 升到 1.20.0 时，先看 `optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `output_attentions`, `output_hidden_states`, `return_dict`

## 对照发行文件

对照对象是 `optimum_habana-1.19.1-py3-none-any.whl` 与 `optimum_habana-1.20.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "optimum_habana-1.19.1-py3-none-any.whl" "optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward"
python inspect_ai_wheel.py "optimum_habana-1.20.0-py3-none-any.whl" "optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward"
```

[PyPI · 1.19.1 · 2025-10-21](https://pypi.org/project/optimum-habana/1.19.1/#files) · [PyPI · 1.20.0 · 2026-01-14](https://pypi.org/project/optimum-habana/1.20.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `output_attentions`，挑一个具体的值，沿着封装层追到 `forward`。在 1.19.1 和 1.20.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

升级到 `optimum-habana 1.20.0` 时，我会先在配置字典里找 `output_attentions`。`optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward` 的参数？从 1.19.1 升到 1.20.0 后，怎样用一次测试查明 `output_attentions` 是否仍由这一层决定？
