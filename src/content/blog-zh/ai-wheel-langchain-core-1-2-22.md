---
title: "langchain-core 1.2.22 · loading.load_prompt 增加显式参数 allow_dangerous_paths"
description: "老版本和新文档同桌时，这个名字值得圈出来。loading.load_prompt 在 langchain-core 1.2.22 明列了 allow_dangerous_paths，1.2.21 的签名没列这一项。"
pubDate: 2026-03-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-24", "source": "https://pypi.org/project/langchain-core/1.2.22/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.21 到 1.2.22 的变化

从 1.2.21 升到 1.2.22 时，先看 `langchain_core.prompts.loading.load_prompt` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allow_dangerous_paths`

## 对照发行文件

对照对象是 `langchain_core-1.2.21-py3-none-any.whl` 与 `langchain_core-1.2.22-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_core-1.2.21-py3-none-any.whl" "langchain_core.prompts.loading.load_prompt"
python inspect_ai_wheel.py "langchain_core-1.2.22-py3-none-any.whl" "langchain_core.prompts.loading.load_prompt"
```

[PyPI · 1.2.21 · 2026-03-23](https://pypi.org/project/langchain-core/1.2.21/#files) · [PyPI · 1.2.22 · 2026-03-24](https://pypi.org/project/langchain-core/1.2.22/#files)

## 在项目里做一次回归测试

保留一条在 1.2.21 下通过的 `load_prompt` 调用，原样放到 1.2.22 里跑一遍。再按新签名给 `allow_dangerous_paths` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`langchain_core.prompts.loading.load_prompt` 在 1.2.22 新增了 `allow_dangerous_paths`，并给它留了默认值。我的第一条测试会沿用 1.2.21 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.2.22 调用 `load_prompt` 时，省略 `allow_dangerous_paths` 会取什么值？你准备拿哪一项结果和 1.2.21 对照？
