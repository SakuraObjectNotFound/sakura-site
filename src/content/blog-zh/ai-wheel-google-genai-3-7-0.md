---
title: "google-genai 3.7.0 · Part.from_function_response 增加显式参数 id"
description: "对照 google-genai 的 3.6.1 和 3.7.0 两份 Python 发行文件，Part.from_function_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://pypi.org/project/google-genai/3.7.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.6.1 到 3.7.0 的变化

从 3.6.1 升到 3.7.0 时，先看 `google.genai.types.Part.from_function_response` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `id`

## 对照发行文件

对照对象是 `google_genai-3.6.1-py3-none-any.whl` 与 `google_genai-3.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_genai-3.6.1-py3-none-any.whl" "google.genai.types.Part.from_function_response"
python inspect_ai_wheel.py "google_genai-3.7.0-py3-none-any.whl" "google.genai.types.Part.from_function_response"
```

[PyPI · 3.6.1 · 2026-11-18](https://pypi.org/project/google-genai/3.6.1/#files) · [PyPI · 3.7.0 · 2026-12-02](https://pypi.org/project/google-genai/3.7.0/#files)

## 在项目里做一次回归测试

保留一条在 3.6.1 下通过的 `from_function_response` 调用，原样放到 3.7.0 里跑一遍。再按新签名给 `id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`google.genai.types.Part.from_function_response` 在 3.7.0 新增了 `id`，并给它留了默认值。我的第一条测试会沿用 3.6.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.7.0 调用 `from_function_response` 时，省略 `id` 会取什么值？你准备拿哪一项结果和 3.6.1 对照？
