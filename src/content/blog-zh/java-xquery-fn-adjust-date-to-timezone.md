---
title: "调整日期的时区：Java 查询实验 adjust-date-to-timezone"
description: "条目数很有默契，值和类型也这么整齐吗？从 fn:adjust-date-to-timezone(xs:date(\"2002-03-07\"), ()) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:date → xs:integer → xs:boolean。"
pubDate: 2026-10-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:adjust-date-to-timezone(xs:date("2002-03-07"), ())`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:adjust-date-to-timezone(xs:date(\"2002-03-07\"), ())",
            "fn:count(fn:adjust-date-to-timezone(()))",
            "empty(adjust-date-to-timezone((), ()))"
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
  xs:date = [2002-03-07]
items = 1
  xs:integer = [0]
items = 1
  xs:boolean = [true]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/adjust-date-to-timezone.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/adjust-date-to-timezone.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从码点生成字符串：Java 查询实验 codepoints-to-string](/zh/blog/java-xquery-fn-codepoints-to-string/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`fn:adjust-date-to-timezone(xs:date("2002-03-07"), ())` 和第 2 条都只返回一项，类型却从 `xs:date` 换成了 `xs:integer`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:date`，它该怎样处理 `fn:count(fn:adjust-date-to-timezone(()))` 给出的 `xs:integer`？
