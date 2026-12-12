---
title: "timm 1.0.23 · muon.muon 增加显式参数 scale_eps"
description: "对照 timm 的 1.0.22 和 1.0.23 两份 Python 发行文件，muon.muon 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-05", "source": "https://pypi.org/project/timm/1.0.23/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.22 到 1.0.23 的变化

从 1.0.22 升到 1.0.23 时，先看 `timm.optim.muon.muon` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `scale_eps`
- 新增无默认值项 · `scale_eps`

## 对照发行文件

对照对象是 `timm-1.0.22-py3-none-any.whl` 与 `timm-1.0.23-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "timm-1.0.22-py3-none-any.whl" "timm.optim.muon.muon"
python inspect_ai_wheel.py "timm-1.0.23-py3-none-any.whl" "timm.optim.muon.muon"
```

[PyPI · 1.0.22 · 2025-11-05](https://pypi.org/project/timm/1.0.22/#files) · [PyPI · 1.0.23 · 2026-01-05](https://pypi.org/project/timm/1.0.23/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.0.22 上跑通过的 `muon` 调用。把原参数按 1.0.23 的签名绑定一次，查清 `scale_eps` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在 `timm.optim.muon.muon` 的测试里保留一次省略 `scale_eps` 的调用。1.0.22 的签名没有要求提供它，1.0.23 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `scale_eps`？如果拿不到这个值，调用 `muon` 的流程应该在哪一步停下来？
