---
title: "合并重复原子值：Java 查询实验 distinct-values"
description: "在 Java 17 中用 Saxon-HE 12.5 合并重复原子值。本例并排记录每次查询返回的条目数量和内容，跟踪 distinct-values 在不同输入上的结果。"
pubDate: 2026-03-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:distinct-values((xs:unsignedShort("65535")))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:distinct-values((xs:unsignedShort(\"65535\")))",
            "fn:distinct-values((xs:unsignedShort(\"44633\")))",
            "fn:distinct-values((xs:float(\"-3.4028235E38\")))"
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
  value = [65535]
items = 1
  value = [44633]
items = 1
  value = [-3.4028235E38]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/distinct-values.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/distinct-values.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从前缀定位命名空间：Java 查询实验 namespace-uri-for-prefix](/zh/blog/java-xquery-fn-namespace-uri-for-prefix/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
第一组返回 `["65535"]`，第二组是 `["44633"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `65535`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
