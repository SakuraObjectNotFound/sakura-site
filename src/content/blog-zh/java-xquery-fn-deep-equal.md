---
title: "按结构比较结果：Java 查询实验 deep-equal"
description: "数完条目先别下班，再翻翻每一项的名牌。从 fn:deep-equal([map{1:1, 2:2}], [map{2:2, 1:1}]) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"true\" → \"false\"。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:deep-equal([map{1:1, 2:2}], [map{2:2, 1:1}])`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:deep-equal([map{1:1, 2:2}], [map{2:2, 1:1}])",
            "fn:deep-equal(map{12:[1,2,3]}, map{12:[3,2,1]})"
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
  xs:boolean = [false]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/deep-equal.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/deep-equal.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从限定名定位命名空间：Java 查询实验 namespace-uri-from-QName](/zh/blog/java-xquery-fn-namespace-uri-from-qname/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`fn:deep-equal([map{1:1, 2:2}], [map{2:2, 1:1}])` 交给 Java 的是布尔值 `true`。我会给这个测试再加一条断言，核对序列里的项确实是 `xs:boolean`。把字符串 `"false"` 交给 `fn:boolean`，结果反而是 `true`，因为它有五个字符。

## 思考

`fn:deep-equal([map{1:1, 2:2}], [map{2:2, 1:1}])` 得到 `true`。如果把它的输出写成字符串再读回来，用 `xs:boolean` 转换和用 `fn:boolean` 判断，哪种做法能保留原来的真假？再试一下相反的值。
