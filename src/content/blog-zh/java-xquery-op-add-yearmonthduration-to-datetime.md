---
title: "年月时长与日期时间相加：Java 查询实验 add-yearMonthDuration-to-dateTime"
description: "条目数很有默契，值和类型也这么整齐吗？从 xs:dateTime(\"2000-10-30T11:12:00\") + xs:yearMonthDuration(\"P1Y2M\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"2001-12-30T11:12:00\" → \"1996-04-07T01:40:52Z\" → \"2030-12-31T23:59:59Z\"。"
pubDate: 2026-05-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:dateTime("2000-10-30T11:12:00") + xs:yearMonthDuration("P1Y2M")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dateTime(\"2000-10-30T11:12:00\") + xs:yearMonthDuration(\"P1Y2M\")",
            "xs:dateTime(\"1996-04-07T01:40:52Z\") + xs:yearMonthDuration(\"P0Y0M\")",
            "xs:dateTime(\"2030-12-31T23:59:59Z\") + xs:yearMonthDuration(\"P0Y0M\")"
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
  xs:dateTime = [2001-12-30T11:12:00]
items = 1
  xs:dateTime = [1996-04-07T01:40:52Z]
items = 1
  xs:dateTime = [2030-12-31T23:59:59Z]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/add-yearMonthDuration-to-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/add-yearMonthDuration-to-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [年月时长与日期求差：Java 查询实验 subtract-yearMonthDuration-from-date](/zh/blog/java-xquery-op-subtract-yearmonthduration-from-date/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

从 `xs:dateTime("2000-10-30T11:12:00") + xs:yearMonthDuration("P1Y2M")` 得到的 `2001-12-30T11:12:00` 属于 `xs:dateTime`。这组查询的每一次输出都是这个类型，最后一条的值为 `2030-12-31T23:59:59Z`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `xs:dateTime("2000-10-30T11:12:00") + xs:yearMonthDuration("P1Y2M")` 的结果 `2001-12-30T11:12:00` 按文本保存，读回时怎样恢复 `xs:dateTime`？如果你保留了原始类型，还需要哪些转换？
