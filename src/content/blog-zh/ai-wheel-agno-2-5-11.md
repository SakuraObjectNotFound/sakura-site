---
title: "agno 2.5.11 · GoogleDriveTools.list_files 增加显式参数 page_token"
description: "对照 agno 的 2.5.10 和 2.5.11 两份 Python 发行文件，GoogleDriveTools.list_files 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/agno/2.5.11/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.5.10 到 2.5.11 的变化

从 2.5.10 升到 2.5.11 时，先看 `agno.tools.google.drive.GoogleDriveTools.list_files` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `page_token`

## 对照发行文件

对照对象是 `agno-2.5.10-py3-none-any.whl` 与 `agno-2.5.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "agno-2.5.10-py3-none-any.whl" "agno.tools.google.drive.GoogleDriveTools.list_files"
python inspect_ai_wheel.py "agno-2.5.11-py3-none-any.whl" "agno.tools.google.drive.GoogleDriveTools.list_files"
```

[PyPI · 2.5.10 · 2026-03-17](https://pypi.org/project/agno/2.5.10/#files) · [PyPI · 2.5.11 · 2026-03-26](https://pypi.org/project/agno/2.5.11/#files)

## 在项目里做一次回归测试

保留一条在 2.5.10 下通过的 `list_files` 调用，原样放到 2.5.11 里跑一遍。再按新签名给 `page_token` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `page_token` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.5.11 调用 `list_files` 时，省略 `page_token` 会取什么值？你准备拿哪一项结果和 2.5.10 对照？
