---
title: "AI 抄表时，空白、零和没找到这一栏该怎么存？"
description: "用七条 JSON 检查报名表里的剩余名额，找出 Python 默认值吞掉零的那一步。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["AI 实践","Python","JSON","Document AI"]
featured: false
draft: false
---

报名表上写着「剩余名额 0」。助手把它读成了数字零，网页却显示「待确认」。查到最后，模型、接口和数据库都给了同一个答案，最后一行显示代码把它换掉了。

[Dharma Field Extractor 的介绍](https://huggingface.co/blog/Dharma-AI/dharma-field-extractor)讨论了开放抽取和按指定结构填写字段两种方式。用指定结构接收结果时，先给每个状态一个处理办法。下面是这张报名表自己的约定。

## 一列数据的四个去处

- 缺少 `seats` 键，回头检查是否拿到了正确版本的表。
- 有键且值为 `null`，保留未知，等工作人员补录。
- 非负整数是有效名额，零表示满员。
- 布尔值、空字符串、数字字符串和负数进入复核。

保存为 `field_states.py`，执行 `python field_states.py`。

```python
import json

def inspect(row):
    if "seats" not in row:
        return "missing"
    v = row["seats"]
    if v is None:
        return "unknown"
    if type(v) is int and v >= 0:
        return "known:" + str(v)
    return "review"

for raw in ['{}', '{"seats":null}', '{"seats":0}', '{"seats":false}',
            '{"seats":""}', '{"seats":"0"}', '{"seats":4}']:
    row = json.loads(raw)
    print(repr(row.get("seats") or "?"), inspect(row))
```

前五行左侧都打印问号，第五行输入的是空字符串。第六行的字符串 `"0"` 非空，左侧原样打印，右侧仍会要求复核。`or` 用真值决定是否取备用值，缺键、空值、零和 False 在这里走了同一条路。看右侧，第三行已经恢复了 `known:0`，第四行进入 review。

## 为什么要专门测 false

[Python 的 JSON 解码表](https://docs.python.org/3/library/json.html)列出了数字和布尔值对应的 Python 类型。试着把 `type(v) is int` 改为 `isinstance(v, int)`。由于 bool 是 int 的子类，False 会通过类型和非负检查。恢复原来的判断，再给样本加上 `{"seats":-1}`，预期要复核。

如果上游明确允许数字字符串，先单独写转换规则，保留原始值和转换记录。导出前再统计一次满员、未知和缺栏的数量。这样能定位零是在哪一层消失的。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `field_states.py`

## 读后有感

剩余名额是零，这条消息对正准备出门的人再有用不过。偏偏一到网页上，零就可能和没填一起变成问号。我会把满员的活动放在第一行验收，省得读者坐两站车来替我们查这个空。

## 思考

一张旧报名表从没问过剩余名额，另一张新表漏填了。你会把哪张退回去请人补上？
