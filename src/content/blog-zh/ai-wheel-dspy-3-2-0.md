---
title: "dspy 3.2.0 · clients.configure_cache 增加显式参数 restrict_pickle"
description: "对照 dspy 的 3.1.3 和 3.2.0 两份 Python 发行文件，clients.configure_cache 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-21", "source": "https://pypi.org/project/dspy/3.2.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.3 到 3.2.0 的变化

从 3.1.3 升到 3.2.0 时，先看 `dspy.clients.configure_cache` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `restrict_pickle`, `safe_types`

## 对照发行文件

对照对象是 `dspy-3.1.3-py3-none-any.whl` 与 `dspy-3.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dspy-3.1.3-py3-none-any.whl" "dspy.clients.configure_cache"
python inspect_ai_wheel.py "dspy-3.2.0-py3-none-any.whl" "dspy.clients.configure_cache"
```

[PyPI · 3.1.3 · 2026-02-05](https://pypi.org/project/dspy/3.1.3/#files) · [PyPI · 3.2.0 · 2026-04-21](https://pypi.org/project/dspy/3.2.0/#files)

## 在项目里做一次回归测试

保留一条在 3.1.3 下通过的 `configure_cache` 调用，原样放到 3.2.0 里跑一遍。再按新签名给 `restrict_pickle` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `restrict_pickle` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 3.2.0 调用 `configure_cache` 时，省略 `restrict_pickle` 会取什么值？你准备拿哪一项结果和 3.1.3 对照？
