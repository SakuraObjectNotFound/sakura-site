---
title: "langsmith 0.8.0 · Client.pull_prompt 增加显式参数 dangerously_pull_public_prompt"
description: "包装函数还背着旧台词吗？从 langsmith 0.7.38 升到 0.8.0，dangerously_pull_public_prompt 出现在 Client.pull_prompt 的显式形参里。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/langsmith/0.8.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.7.38 到 0.8.0 的变化

从 0.7.38 升到 0.8.0 时，先看 `langsmith.client.Client.pull_prompt` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `dangerously_pull_public_prompt`

## 对照发行文件

对照对象是 `langsmith-0.7.38-py3-none-any.whl` 与 `langsmith-0.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langsmith-0.7.38-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
python inspect_ai_wheel.py "langsmith-0.8.0-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
```

[PyPI · 0.7.38 · 2026-04-29](https://pypi.org/project/langsmith/0.7.38/#files) · [PyPI · 0.8.0 · 2026-04-30](https://pypi.org/project/langsmith/0.8.0/#files)

## 在项目里做一次回归测试

保留一条在 0.7.38 下通过的 `pull_prompt` 调用，原样放到 0.8.0 里跑一遍。再按新签名给 `dangerously_pull_public_prompt` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`langsmith.client.Client.pull_prompt` 在 0.8.0 新增了 `dangerously_pull_public_prompt`，并给它留了默认值。我的第一条测试会沿用 0.7.38 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.8.0 调用 `pull_prompt` 时，省略 `dangerously_pull_public_prompt` 会取什么值？你准备拿哪一项结果和 0.7.38 对照？
