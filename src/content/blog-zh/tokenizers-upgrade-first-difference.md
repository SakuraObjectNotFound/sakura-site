---
title: "分词器升级后，怎样揪出第一处不同的 token ID？"
description: "用 Python 比较两批离线导出的编号，区分中间替换、末尾缩短和空序列。再把差异追溯到具体文本和配置。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["技术长文","Python","Tokenizers","Unicode"]
featured: false
draft: false
---

分词器把原文切成一小段一小段，每段叫一个 token，再按词表给它一个编号。假定同一句话旧版给出 `[8, 2]`，新版只给出 `[8]`。用 Python 的 `zip` 把两列配对，得到的只有 `(8, 8)`。每一对都相等，恰好丢掉的那个编号连参加比较的机会都没有。

## 升级公告里值得留意的两个细节

Hugging Face 在 [Tokenizers 1.0.0 的发布文章](https://huggingface.co/blog/tokenizers-v1-release)中记录了与 0.23 的一致性检查。文中给出的 99.99% 指的是其测试语料上整次编码得到相同 ID 序列的比例。作者还提到 Unicode 表更新会影响部分输入，并列出首版尚待补齐的能力，包括一些窗口与字节偏移功能。

假设你的应用要在原文中高亮一个命中的词，验收时就有两道独立的问题。模型读到的编号一致吗？页面能把这个词标到正确的位置吗？先做第一道。

## 比对两次离线导出

先试比较器。把代码存成 `compare_ids.py`，用 Python 3 执行 `python compare_ids.py`。`old` 和 `new` 已经放了两批模拟编号，这一步不用安装分词器。

```python
from itertools import zip_longest

def compare(before, after):
    for key in sorted(before.keys() | after.keys()):
        if key not in before or key not in after:
            print(key, "missing sample")
            continue
        pairs = zip_longest(before[key], after[key], fillvalue=None)
        for pos, (a, b) in enumerate(pairs):
            if a != b:
                print(key, pos, a, b)
                break

old = {"a": [10, 31, 2], "b": [8, 2], "c": [], "d": [17]}
new = {"a": [10, 41, 2], "b": [8], "c": [], "e": [17]}
compare(old, new)
```

开头那两列就在样本 b 里。`zip_longest` 让短的一边用 `None` 补位，于是多出一对 `(2, None)`。

输出 `a 1 31 41` 表示从零计数的第 1 位发生替换。`b 1 2 None` 指向新版缺失的末项。这里限定合法 ID 为整数，所以 `None` 可以安全代表空缺。两边的 c 都是空列表，所以没有这一行。最后两行都写着 `missing sample`。回头查两份字典，d 只在旧版，e 只在新版。

换成真实数据时，在两个隔离环境里分别加载同一份分词器文件，固定是否添加特殊标记、是否截断和最大长度。给每条原始文本分配稳定的样本名，保存样本名与整数列表。

## 拿第一处差异回查原文

挑三组有具体用途的输入。把带重音的单个字符和字母加组合重音各存一份，再放入含窄空格的商品规格，以及长度恰在截断线两侧的标题。保留原始字符串和转义后的码点，避免编辑器把两份看似相同的输入合并。

比较器报的下标数的是 token。一个 token 可能横跨好几个字，回查原文时要看分词器给出的对应范围。若差异集中在结尾，先查特殊标记和截断设置。若第二道高亮测试失败，给原文加一个多字节字符，分别记录字节下标与字符下标。最后拿故障样本穿过真实的检索或分类流程，确认有多少用户结果受到影响。

## 读后有感

“都一样”这三个字，我得先使个坏才敢写。把最后一个编号偷偷删了再跑一遍，比较器要是还点头，我就知道这回该升级谁了。

## 思考

原文才多了一个空格，后面几十个编号全变了。你会把哪一小段原文和哪几个编号放在一起给人看？
