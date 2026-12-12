---
title: "agno 3.0.11 · PageFileSystem.tools 增加显式参数 transport"
description: "对照 agno 的 3.0.10 和 3.0.11 两份 Python 发行文件，PageFileSystem.tools 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-23", "source": "https://pypi.org/project/agno/3.0.11/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.0.10 到 3.0.11 的变化

从 3.0.10 升到 3.0.11 时，先看 `agno.knowledge.page.filesystem.PageFileSystem.tools` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `transport`, `max_output_bytes`

## 对照发行文件

对照对象是 `agno-3.0.10-py3-none-any.whl` 与 `agno-3.0.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "agno-3.0.10-py3-none-any.whl" "agno.knowledge.page.filesystem.PageFileSystem.tools"
python inspect_ai_wheel.py "agno-3.0.11-py3-none-any.whl" "agno.knowledge.page.filesystem.PageFileSystem.tools"
```

[PyPI · 3.0.10 · 2026-09-16](https://pypi.org/project/agno/3.0.10/#files) · [PyPI · 3.0.11 · 2026-09-23](https://pypi.org/project/agno/3.0.11/#files)

## 在项目里做一次回归测试

保留一条在 3.0.10 下通过的 `tools` 调用，原样放到 3.0.11 里跑一遍。再按新签名给 `transport` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `transport` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 3.0.11 调用 `tools` 时，省略 `transport` 会取什么值？你准备拿哪一项结果和 3.0.10 对照？
