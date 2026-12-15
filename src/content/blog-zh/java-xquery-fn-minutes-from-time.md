---
title: "从时刻中取分钟：Java 查询实验 minutes-from-time"
description: "数完条目先别下班，再翻翻每一项的名牌。从 minutes-from-time(xs:time(\"23:11:12.43\")) eq 11 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。"
pubDate: 2026-08-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `minutes-from-time(xs:time("23:11:12.43")) eq 11`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "minutes-from-time(xs:time(\"23:11:12.43\")) eq 11",
            "fn:abs(fn:minutes-from-time(xs:time(\"23:20:00Z\")))",
            "+fn:minutes-from-time(xs:time(\"10:00:00Z\"))"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                var type = item instanceof net.sf.saxon.s9api.XdmAtomicValue atom
                        ? "xs:" + atom.getTypeName().getLocalName()
                        : item.getClass().getSimpleName();
                System.out.println("  " + type + " = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  xs:boolean = [true]
items = 1
  xs:integer = [20]
items = 1
  xs:integer = [0]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/minutes-from-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/minutes-from-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从日期时间中取月份：Java 查询实验 month-from-dateTime](/zh/blog/java-xquery-fn-month-from-datetime/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`minutes-from-time(xs:time("23:11:12.43")) eq 11` 和第 2 条都只返回一项，类型却从 `xs:boolean` 换成了 `xs:integer`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:boolean`，它该怎样处理 `fn:abs(fn:minutes-from-time(xs:time("23:20:00Z")))` 给出的 `xs:integer`？
