---
title: "dashscope 2.1.0 · HttpTts.stream 增加显式参数 extra_headers"
description: "对照 dashscope 的 2.0.4 和 2.1.0 两份 Python 发行文件，HttpTts.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-13", "source": "https://pypi.org/project/dashscope/2.1.0/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.0.4 到 2.1.0 的变化

从 2.0.4 升到 2.1.0 时，先看 `dashscope.resources.audio.http_tts.HttpTts.stream` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `extra_headers`, `extra_query`, `extra_body`, `max_retries`

## 对照发行文件

对照对象是 `dashscope-2.0.4-py3-none-any.whl` 与 `dashscope-2.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dashscope-2.0.4-py3-none-any.whl" "dashscope.resources.audio.http_tts.HttpTts.stream"
python inspect_ai_wheel.py "dashscope-2.1.0-py3-none-any.whl" "dashscope.resources.audio.http_tts.HttpTts.stream"
```

[PyPI · 2.0.4 · 2026-11-06](https://pypi.org/project/dashscope/2.0.4/#files) · [PyPI · 2.1.0 · 2026-11-13](https://pypi.org/project/dashscope/2.1.0/#files)

## 在项目里做一次回归测试

保留一条在 2.0.4 下通过的 `stream` 调用，原样放到 2.1.0 里跑一遍。再按新签名给 `extra_headers` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`dashscope.resources.audio.http_tts.HttpTts.stream` 在 2.1.0 新增了 `extra_headers`，并给它留了默认值。我的第一条测试会沿用 2.0.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `dashscope.resources.audio.http_tts.HttpTts.stream` 的参数？从 2.0.4 升到 2.1.0 后，怎样用一次测试查明 `extra_headers` 是否仍由这一层决定？
