---
title: "年月时长与日期时间求差：Java 查询实验 subtract-yearMonthDuration-from-dateTime"
description: "在 Java 17 中用 Saxon-HE 12.5 年月时长与日期时间求差。本例并排记录每次查询返回的条目数量和内容，跟踪 subtract-yearMonthDuration-from-dateTime 在不同输入上的结果。"
pubDate: 2026-04-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:dateTime("2000-10-30T11:12:00") - xs:yearMonthDuration("P1Y2M")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dateTime(\"2000-10-30T11:12:00\") - xs:yearMonthDuration(\"P1Y2M\")",
            "xs:dateTime(\"2030-12-31T23:59:59Z\") - xs:yearMonthDuration(\"P0Y0M\")",
            "xs:dateTime(\"1996-04-07T01:40:52Z\") - xs:yearMonthDuration(\"P0Y0M\")"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                System.out.println("  value = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  value = [1999-08-30T11:12:00]
items = 1
  value = [2030-12-31T23:59:59Z]
items = 1
  value = [1996-04-07T01:40:52Z]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/subtract-yearMonthDuration-from-dateTime.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/subtract-yearMonthDuration-from-dateTime.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检验Base64 二进制值的大于比较：Java 查询实验 base64Binary-greater-than](/zh/blog/java-xquery-op-base64binary-greater-than/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
第一组返回 `["1999-08-30T11:12:00"]`，第二组是 `["2030-12-31T23:59:59Z"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `1999-08-30T11:12:00`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
