---
title: "检验年月的相等性：Java 查询实验 gYearMonth-equal"
description: "在 Java 17 中用 Saxon-HE 12.5 检验年月的相等性。本例并排记录每次查询返回的条目数量和内容，跟踪 gYearMonth-equal 在不同输入上的结果。"
pubDate: 2026-09-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:gYearMonth("2001-12") ne xs:gYearMonth("2001-11")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:gYearMonth(\"2001-12\") ne xs:gYearMonth(\"2001-11\")",
            "xs:gYearMonth(\"1970-01Z\") eq xs:gYearMonth(\"2030-12Z\")"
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
  value = [true]
items = 1
  value = [false]
```

在表达式中找出比较两侧的类型和比较符。一般比较会在序列中寻找满足条件的配对；值比较针对至多一个原子值。把类型和基数记录在测试名里。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/gYearMonth-equal.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/gYearMonth-equal.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检验时刻的小于比较：Java 查询实验 time-less-than](/zh/blog/java-xquery-op-time-less-than/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
第一组返回 `["true"]`，第二组是 `["false"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `true`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
