---
title: "约束结果最多有一项：Java 查询实验 zero-or-one"
description: "在 Java 17 中用 Saxon-HE 12.5 约束结果最多有一项。本例并排记录每次查询返回的条目数量和内容，跟踪 zero-or-one 在不同输入上的结果。"
pubDate: 2026-09-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:zero-or-one(xs:nonNegativeInteger("0"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:zero-or-one(xs:nonNegativeInteger(\"0\"))",
            "fn:zero-or-one(xs:unsignedShort(\"44633\"))",
            "fn:zero-or-one(xs:unsignedShort(\"65535\"))"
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
  value = [0]
items = 1
  value = [44633]
items = 1
  value = [65535]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/zero-or-one.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/zero-or-one.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [用分隔符连接文本：Java 查询实验 string-join](/zh/blog/java-xquery-fn-string-join/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
第一组返回 `["0"]`，第二组是 `["44633"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `0`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
