---
title: "以参数数组调用函数：Java 查询实验 apply"
description: "在 Java 17 中用 Saxon-HE 12.5 以参数数组调用函数。本例并排记录每次查询返回的条目数量和内容，跟踪 apply 在不同输入上的结果。"
pubDate: 2026-06-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `apply(substring('flower', ?, ?), [ 3, 2 ])`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "apply(substring('flower', ?, ?), [ 3, 2 ])",
            "let $func := function($a,$b,$c) { $a + $b + $c }\n           , $args := [ 1, 2, 3 ]\n         return apply($func, $args)"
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
  xs:string = [ow]
items = 1
  xs:integer = [6]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/apply.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/apply.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [逐对处理两个序列：Java 查询实验 for-each-pair](/zh/blog/java-xquery-fn-for-each-pair/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`apply(substring('flower', ?, ?), [ 3, 2 ])` 和第 2 条都只返回一项，类型却从 `xs:string` 换成了 `xs:integer`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `let $func := function($a,$b,$c) { $a + $b + $c } , $args := [ 1, 2, 3 ] return apply($func, $args)` 给出的 `xs:integer`？
