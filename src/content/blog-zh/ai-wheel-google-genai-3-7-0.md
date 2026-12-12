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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "google_genai-3.6.1-py3-none-any.whl" "google.genai.types.Part.from_function_response"
python inspect_ai_wheel.py "google_genai-3.7.0-py3-none-any.whl" "google.genai.types.Part.from_function_response"
```

[PyPI · 3.6.1 · 2026-11-18](https://pypi.org/project/google-genai/3.6.1/#files) · [PyPI · 3.7.0 · 2026-12-02](https://pypi.org/project/google-genai/3.7.0/#files)

## 在项目里做一次回归测试

保留一条在 3.6.1 下通过的 `from_function_response` 调用，原样放到 3.7.0 里跑一遍。再按新签名给 `id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会在记录里单列 `id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 3.7.0 调用 `from_function_response` 时，省略 `id` 会取什么值？你准备拿哪一项结果和 3.6.1 对照？
