---
title: "markitdown 0.1.10 · pre_process.pre_process_docx 增加显式参数 archive_limits"
description: "从 markitdown 0.1.9 升到 0.1.10，archive_limits 出现在 pre_process.pre_process_docx 的显式形参里。复制新版示例之前，先问问旧包认不认这个名字。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/markitdown/0.1.10/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.9 到 0.1.10 的变化

从 0.1.9 升到 0.1.10 时，先看 `markitdown.converter_utils.docx.pre_process.pre_process_docx` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `archive_limits`

## 对照发行文件

对照对象是 `markitdown-0.1.9-py3-none-any.whl` 与 `markitdown-0.1.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "markitdown-0.1.9-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
python inspect_ai_wheel.py "markitdown-0.1.10-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
```

[PyPI · 0.1.9 · 2026-10-21](https://pypi.org/project/markitdown/0.1.9/#files) · [PyPI · 0.1.10 · 2026-12-03](https://pypi.org/project/markitdown/0.1.10/#files)

## 在项目里做一次回归测试

保留一条在 0.1.9 下通过的 `pre_process_docx` 调用，原样放到 0.1.10 里跑一遍。再按新签名给 `archive_limits` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`markitdown.converter_utils.docx.pre_process.pre_process_docx` 在 0.1.10 新增了 `archive_limits`，并给它留了默认值。我的第一条测试会沿用 0.1.9 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.1.10 调用 `pre_process_docx` 时，省略 `archive_limits` 会取什么值？你准备拿哪一项结果和 0.1.9 对照？
