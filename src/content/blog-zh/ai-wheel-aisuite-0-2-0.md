---
title: "aisuite 0.2.0 · Tools.execute_tool 增加显式参数 tool_policy"
description: "对照 aisuite 的 0.1.14 和 0.2.0 两份 Python 发行文件，Tools.execute_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/aisuite/0.2.0/#files", "publisher": "aisuite · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.14 到 0.2.0 的变化

从 0.1.14 升到 0.2.0 时，先看 `aisuite.utils.tools.Tools.execute_tool` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tool_policy`, `tool_policy_context`

## 对照发行文件

对照对象是 `aisuite-0.1.14-py3-none-any.whl` 与 `aisuite-0.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "aisuite-0.1.14-py3-none-any.whl" "aisuite.utils.tools.Tools.execute_tool"
python inspect_ai_wheel.py "aisuite-0.2.0-py3-none-any.whl" "aisuite.utils.tools.Tools.execute_tool"
```

[PyPI · 0.1.14 · 2025-11-25](https://pypi.org/project/aisuite/0.1.14/#files) · [PyPI · 0.2.0 · 2026-09-18](https://pypi.org/project/aisuite/0.2.0/#files)

## 在项目里做一次回归测试

保留一条在 0.1.14 下通过的 `execute_tool` 调用，原样放到 0.2.0 里跑一遍。再按新签名给 `tool_policy` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`aisuite.utils.tools.Tools.execute_tool` 在 0.2.0 新增了 `tool_policy`，并给它留了默认值。我的第一条测试会沿用 0.1.14 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `aisuite.utils.tools.Tools.execute_tool` 的参数？从 0.1.14 升到 0.2.0 后，怎样用一次测试查明 `tool_policy` 是否仍由这一层决定？
