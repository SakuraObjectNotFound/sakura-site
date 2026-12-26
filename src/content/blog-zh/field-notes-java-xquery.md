---
title: "空序列、空字符串和零，传回 Java 后还分得清吗？"
description: "把一份缺失折扣码的订单交给 XQuery 和 Java，区分空序列、空字符串和数值零。"
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["Java", "XQuery", "Saxon"]
draft: false
featured: false
---

客服导出一张订单表，发现有些折扣码一栏是空的。查原始 XML，有些订单完全没有 `code` 元素，有些有一个空元素。前者可能从未提交，后者可能是用户主动清空。导出程序若直接写空白，回导时就很难还原这次操作。

## 先保留结果的形状

在 [Saxon 查询样例](/zh/labs/java-xquery/?case=java-xquery-fn-avg) 的 `queries` 数组里放入下面四条表达式。使用 Java 17 和 Saxon-HE 12.5，保留循环里的 `size()` 以及逐项打印。

在样例页展开源码，保存完整的 `Demo.java`。找到从 `String[] queries = {` 开始、以 `};` 结束的几行，用下方数组整体替换。按样例页的步骤把 Saxon 和 XML Resolver 的 JAR 放进 `lib` 子目录，在源码目录执行 `java -cp "lib/*" Demo.java`。不要把这四行 XML 当成另一个 Java 文件。

```java
String[] queries = {
    "<order/>/code/string()",
    "<order><code/></order>/code/string()",
    "<order><code>0</code></order>/code/string()",
    "<order><code>A</code><code>B</code></order>/code/string()"
};
```

头两条查询打印出来都看不见折扣码，先去找 `size()`。第一张订单找不到 `code`，路径末尾的 `string()` 一次也没执行，条目数为 0。第二张找到了一个 `<code/>`，取出一个空字符串，条目数是 1。要是看不清，用一对方括号夹着打印每个值。第一张连括号都没有，第二张会多出一对 `[]`。

第三张会看到 `[0]`，里面有一个字符。第四张有两个值，分别是 `[A]`、`[B]`。

## 回写之前先决定缺失的含义

我给更新接口约定四种行为。缺失就保留原值，空字符串就清除，单个非空值就更新，重复节点则返回一条带订单号的校验错误。用旧折扣码 `OLD` 做起点，分别检查四次回写的结果。重复节点的请求还要确认旧值没有被部分覆盖。

把 `string()` 包在整个查询外层会提早丢掉一部分信息。例如 `string(())` 给出空字符串。应当先看数量，再决定是不是取值。

## 复查材料

[W3C · fn:count](https://www.w3.org/TR/2017/REC-xpath-functions-31-20170321/#func-count) · [W3C · fn:string](https://www.w3.org/TR/2017/REC-xpath-functions-31-20170321/#func-string)

## 只有一项，也可能读错

拿[求和与平均值](/zh/labs/java-xquery/?case=java-xquery-fn-avg&with=java-xquery-fn-sum#inspect)做一次类型检查。两条查询都使用 −32768 和 32767。总和是 `xs:integer` 的 −1，平均数是 `xs:decimal` 的 −0.5。若接口只存一个字符串和一个条目计数，接收端需要凭内容猜类型。

给结果行再加一列原子类型。把 `0`、`"0"` 与 `false()` 各跑一次，在格式化之前核对这一列。即便报表把它们都显示成零，回写层也能决定该用数值、文本还是开关。

## 读后有感

订单表里同样是空白的一格，回导时却能让旧折扣码留下，也能把它擦掉。要是轮到我按下导入按钮，我想先看一眼原单里到底有没有 `code` 元素。

## 思考

原单分别是没有 `code` 元素、有一个空元素、元素里写着字符 0。只许在折扣码旁边多加一列，你会怎样填，才能把三张单都原样导回去？
