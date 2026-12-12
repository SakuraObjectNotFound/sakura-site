---
title: "sentence-transformers 5.3.0 · ContrastiveTensionLoss.forward 允许省略 labels"
description: "对照 sentence-transformers 的 5.2.3 和 5.3.0 两份 Python 发行文件，ContrastiveTensionLoss.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/sentence-transformers/5.3.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.2.3 到 5.3.0 的变化

从 5.2.3 升到 5.3.0 时，先看 `sentence_transformers.losses.ContrastiveTensionLoss.ContrastiveTensionLoss.forward` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的无默认值项 · `labels`

## 对照发行文件

对照对象是 `sentence_transformers-5.2.3-py3-none-any.whl` 与 `sentence_transformers-5.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sentence_transformers-5.2.3-py3-none-any.whl" "sentence_transformers.losses.ContrastiveTensionLoss.ContrastiveTensionLoss.forward"
python inspect_ai_wheel.py "sentence_transformers-5.3.0-py3-none-any.whl" "sentence_transformers.losses.ContrastiveTensionLoss.ContrastiveTensionLoss.forward"
```

[PyPI · 5.2.3 · 2026-02-17](https://pypi.org/project/sentence-transformers/5.2.3/#files) · [PyPI · 5.3.0 · 2026-03-12](https://pypi.org/project/sentence-transformers/5.3.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `forward`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `labels` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 5.3.0 调用 `forward` 时，省略 `labels` 会取什么值？你准备拿哪一项结果和 5.2.3 对照？
