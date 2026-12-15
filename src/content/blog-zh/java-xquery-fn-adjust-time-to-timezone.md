---
title: "调整时刻的时区：Java 查询实验 adjust-time-to-timezone"
description: "数完条目先别下班，再翻翻每一项的名牌。从 fn:count(fn:adjust-time-to-timezone((),())) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:time → xs:boolean。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:count(fn:adjust-time-to-timezone((),()))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count(fn:adjust-time-to-timezone((),()))",
            "fn:adjust-time-to-timezone(xs:time(\"10:00:00-05:00\"),())",
            "empty(adjust-time-to-timezone((), ()))"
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
  xs:integer = [0]
items = 1
  xs:time = [10:00:00]
items = 1
  xs:boolean = [true]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/adjust-time-to-timezone.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/adjust-time-to-timezone.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [计算文本长度：Java 查询实验 string-length](/zh/blog/java-xquery-fn-string-length/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`fn:count(fn:adjust-time-to-timezone((),()))` 和第 2 条都只返回一项，类型却从 `xs:integer` 换成了 `xs:time`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:integer`，它该怎样处理 `fn:adjust-time-to-timezone(xs:time("10:00:00-05:00"),())` 给出的 `xs:time`？
