---
title: "google-genai 2.21.0 · Files.download 增加显式参数 destination"
description: "Files.download 在 google-genai 2.21.0 明列了 destination，2.20.0 的签名没列这一项。两份 wheel 摊在桌上，多出来的座位留给了谁？"
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/google-genai/2.21.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.20.0 到 2.21.0 的变化

从 2.20.0 升到 2.21.0 时，先看 `google.genai.files.Files.download` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `destination`

## 对照发行文件

对照对象是 `google_genai-2.20.0-py3-none-any.whl` 与 `google_genai-2.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_genai-2.20.0-py3-none-any.whl" "google.genai.files.Files.download"
python inspect_ai_wheel.py "google_genai-2.21.0-py3-none-any.whl" "google.genai.files.Files.download"
```

[PyPI · 2.20.0 · 2026-08-25](https://pypi.org/project/google-genai/2.20.0/#files) · [PyPI · 2.21.0 · 2026-08-31](https://pypi.org/project/google-genai/2.21.0/#files)

## 在项目里做一次回归测试

保留一条在 2.20.0 下通过的 `download` 调用，原样放到 2.21.0 里跑一遍。再按新签名给 `destination` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`google.genai.files.Files.download` 在 2.21.0 新增了 `destination`，并给它留了默认值。我的第一条测试会沿用 2.20.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.21.0 调用 `download` 时，省略 `destination` 会取什么值？你准备拿哪一项结果和 2.20.0 对照？
