---
title: "dashscope 1.25.14 · VideoSynthesis.call 增加显式参数 reference_urls"
description: "两份 wheel 摊在桌上，多出来的座位留给了谁？VideoSynthesis.call 在 dashscope 1.25.14 明列了 reference_urls，1.25.13 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "dashscope-1.25.13-py3-none-any.whl" "dashscope.aigc.video_synthesis.VideoSynthesis.call"
python inspect_ai_wheel.py "dashscope-1.25.14-py3-none-any.whl" "dashscope.aigc.video_synthesis.VideoSynthesis.call"
```

[PyPI · 1.25.13 · 2026-03-03](https://pypi.org/project/dashscope/1.25.13/#files) · [PyPI · 1.25.14 · 2026-03-16](https://pypi.org/project/dashscope/1.25.14/#files)

## 在项目里做一次回归测试

保留一条在 1.25.13 下通过的 `call` 调用，原样放到 1.25.14 里跑一遍。再按新签名给 `reference_urls` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`dashscope.aigc.video_synthesis.VideoSynthesis.call` 在 1.25.14 新增了 `reference_urls`，并给它留了默认值。我的第一条测试会沿用 1.25.13 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `dashscope.aigc.video_synthesis.VideoSynthesis.call` 的参数？从 1.25.13 升到 1.25.14 后，怎样用一次测试查明 `reference_urls` 是否仍由这一层决定？
