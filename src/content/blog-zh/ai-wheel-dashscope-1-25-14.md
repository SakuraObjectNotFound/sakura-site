---
title: "dashscope 1.25.14 · VideoSynthesis.call 增加显式参数 reference_urls"
description: "对照 dashscope 的 1.25.13 和 1.25.14 两份 Python 发行文件，VideoSynthesis.call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-16", "source": "https://pypi.org/project/dashscope/1.25.14/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.25.13 到 1.25.14 的变化

从 1.25.13 升到 1.25.14 时，先看 `dashscope.aigc.video_synthesis.VideoSynthesis.call` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `reference_urls`, `reference_url`, `media`

## 对照发行文件

对照对象是 `dashscope-1.25.13-py3-none-any.whl` 与 `dashscope-1.25.14-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dashscope-1.25.13-py3-none-any.whl" "dashscope.aigc.video_synthesis.VideoSynthesis.call"
python inspect_ai_wheel.py "dashscope-1.25.14-py3-none-any.whl" "dashscope.aigc.video_synthesis.VideoSynthesis.call"
```

[PyPI · 1.25.13 · 2026-03-03](https://pypi.org/project/dashscope/1.25.13/#files) · [PyPI · 1.25.14 · 2026-03-16](https://pypi.org/project/dashscope/1.25.14/#files)

## 在项目里做一次回归测试

保留一条在 1.25.13 下通过的 `call` 调用，原样放到 1.25.14 里跑一遍。再按新签名给 `reference_urls` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `reference_urls` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.25.14 调用 `call` 时，省略 `reference_urls` 会取什么值？你准备拿哪一项结果和 1.25.13 对照？
