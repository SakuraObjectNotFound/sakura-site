---
title: "openai-agents 0.22.1 · pty_output.collect_pty_output 增加显式参数 poll_output"
description: "对照 openai-agents 的 0.22.0 和 0.22.1 两份 Python 发行文件，pty_output.collect_pty_output 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-08", "source": "https://pypi.org/project/openai-agents/0.22.1/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.22.0 到 0.22.1 的变化

从 0.22.0 升到 0.22.1 时，先看 `agents.sandbox.session.pty_output.collect_pty_output` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `poll_output`, `settle_output`, `wait_for_output`

## 对照发行文件

对照对象是 `openai_agents-0.22.0-py3-none-any.whl` 与 `openai_agents-0.22.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai_agents-0.22.0-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
python inspect_ai_wheel.py "openai_agents-0.22.1-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
```

[PyPI · 0.22.0 · 2026-08-19](https://pypi.org/project/openai-agents/0.22.0/#files) · [PyPI · 0.22.1 · 2026-09-08](https://pypi.org/project/openai-agents/0.22.1/#files)

## 在项目里做一次回归测试

保留一条在 0.22.0 下通过的 `collect_pty_output` 调用，原样放到 0.22.1 里跑一遍。再按新签名给 `poll_output` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`agents.sandbox.session.pty_output.collect_pty_output` 在 0.22.1 新增了 `poll_output`，并给它留了默认值。我的第一条测试会沿用 0.22.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `agents.sandbox.session.pty_output.collect_pty_output` 的参数？从 0.22.0 升到 0.22.1 后，怎样用一次测试查明 `poll_output` 是否仍由这一层决定？
