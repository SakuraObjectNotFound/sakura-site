---
title: "ultralytics 8.4.233 · comet.on_pretrain_routine_end 的新定义"
description: "逐项比对 ultralytics 8.4.232 与 8.4.233 的 Python 源文件，本次记录定位到 comet.on_pretrain_routine_end。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/ultralytics/8.4.233/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`ultralytics.utils.callbacks.comet.on_pretrain_routine_end` 的定义出现于 8.4.233，另一份 wheel 中同一路径没有对应定义。

显式形参：`trainer`

其中没有默认值的形参为 `trainer`.

## 如何复核

对照对象是 `ultralytics-8.4.232-py3-none-any.whl` 与 `ultralytics-8.4.233-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "ultralytics-8.4.232-py3-none-any.whl" "ultralytics.utils.callbacks.comet.on_pretrain_routine_end"
python inspect_ai_wheel.py "ultralytics-8.4.233-py3-none-any.whl" "ultralytics.utils.callbacks.comet.on_pretrain_routine_end"
```

[PyPI · 8.4.232 · 2026-12-10](https://pypi.org/project/ultralytics/8.4.232/#files) · [PyPI · 8.4.233 · 2026-12-10](https://pypi.org/project/ultralytics/8.4.233/#files)

## 留给应用的一项回归练习

固定一小批输入与随机种子，保存批次顺序和首轮输出；复跑时先检查输入顺序再比较结果。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会先查应用里谁引用了 `on_pretrain_routine_end`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

两个版本用到了同一批记录时，如何确认遍历顺序也相同？
