---
title: "给一条 JSON 提取结果做两次验收"
description: "便条上只有日期和事项，JSON 里怎么多了个负责人？先验格式，再追问这人从哪儿来的。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
updatedDate: "2026-12-26"
---

## 负责人待定时怎样填表

便条写着“周五更新价格表，负责人待定”。给它做一张只有两格的表，`action` 记要做的事，`owner` 记负责人。换成 JSON，冒号左边是格子的名字，叫键，右边是填入的值。两个键都得有，还没人接手时把负责人写成 `null`。

- 甲　`{"action":"更新价格表","owner":"Lee"}`
- 乙　`{"action":"更新价格表","owner":null}`

先只看表格。两格都在，姓名可以写字符串，也可以用 `null` 表示尚未确定，两份都过。再看便条，Lee 在哪一句答应接手了？这一关只有乙过。等便条改成“Lee 确认负责”，再评一次。

## 用四条候选记录定位失败原因

把事项统一编码为 `update prices`，限定每条记录只含两个字段。复核人先独立读便条，把确认的负责人填入期望栏。待定用 Python 的 `None` 表示。这个期望值来自人工标注，不能用待验收模型给出的答案回填，否则第二关就失去了对照。

将下例保存为 `owner_test.py`，用 Python 3.13 执行 `python owner_test.py`。这组输入都是合法 JSON，语法错误可在解析阶段另行捕获。

```python
import json

def inspect(raw, expected_owner):
    row = json.loads(raw)
    if not isinstance(row, dict) or set(row) != {"action", "owner"}:
        return "shape"
    owner = row["owner"]
    if not isinstance(row["action"], str):
        return "shape"
    if owner is not None and not isinstance(owner, str):
        return "shape"
    if row["action"] != "update prices" or owner != expected_owner:
        return "evidence"
    return "pass"

samples = [
    ('{"action":"update prices"}', "shape"),
    ('{"action":"update prices","owner":42}', "shape"),
    ('{"action":"update prices","owner":"Lee"}', "evidence"),
    ('{"action":"update prices","owner":null}', "pass"),
]
for raw, expected in samples:
    result = inspect(raw, None)
    assert result == expected
    print(result)
assert inspect(samples[2][0], "Lee") == "pass"
assert inspect(samples[3][0], "Lee") == "evidence"
```

```text
shape
shape
evidence
pass
```

第一条缺字段，第二条把数字当人名，第三条填入原文没确认的人。只有第四条既符合字段约定又忠实保留了待定状态。最后两条断言只改变人工给出的期望值，验证更新证据后，评分也会随之改变。

## 留下一条会让评分器为难的便条

把便条改成“Lee 负责询价，更新价格表的人还没定”。句子里确实有 Lee，任务仍然无人认领。把这个样本加到待定组，要求模型解释名字修饰的是哪一个动作。若业务允许一个人负责多件事，还要按动作分别标注。仅靠在原文里搜索姓名无法完成这步。

这段程序只对照预标注样本，不能自行判断陌生文本的事实。实测时把失败分成解析失败、结构失败和证据失败三列，方便决定应该调整接口还是补上人工复核。这段示例假设输入能被解析。给它传入少了右花括号的字符串，`json.loads` 会抛出 `JSONDecodeError`。做批量验收时，在调用 `inspect` 的循环里单独捕获这个异常，把该条记为解析失败，再处理下一条。

[Python JSON 模块](https://docs.python.org/3.13/library/json.html)

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI 实训室](/zh/ai/lab/)

## 读后有感

便条上明明写着“负责人待定”，一张填得满满当当的表反倒让我多看两眼。这个名字是从哪儿来的？我会把格式和原文依据分开打勾。表格填得再整齐，也不能替同事答应周五去更新价目表。

## 思考

便条只写“由销售组跟进”，负责人一栏却要填个人姓名。问清楚之前，`owner` 这个键和值该怎么写？你准备向谁核实？
