---
title: "用最近偶数处理中点：Java 查询实验 round-half-to-even"
description: "从 fn:round-half-to-even(xs:negativeInteger(\"-1\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:negativeInteger → xs:boolean → xs:unsignedShort。条目数很有默契，值和类型也这么整齐吗？"
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:round-half-to-even(xs:negativeInteger("-1"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:round-half-to-even(xs:negativeInteger(\"-1\"))",
            "round-half-to-even(3.567812E+3, 2) eq 3567.81E0",
            "fn:round-half-to-even(xs:unsignedShort(\"65535\"))"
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
  xs:negativeInteger = [-1]
items = 1
  xs:boolean = [true]
items = 1
  xs:unsignedShort = [65535]
```

把输入数值类型和输出数值写在一起。显示相同的两个数字可能分别来自整数、十进制数或双精度数，后续的除法与舍入会用到这项区别。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/round-half-to-even.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/round-half-to-even.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [列出可见命名空间前缀：Java 查询实验 in-scope-prefixes](/zh/blog/java-xquery-fn-in-scope-prefixes/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`fn:round-half-to-even(xs:negativeInteger("-1"))` 和第 2 条都只返回一项，类型却从 `xs:negativeInteger` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:negativeInteger`，它该怎样处理 `round-half-to-even(3.567812E+3, 2) eq 3567.81E0` 给出的 `xs:boolean`？
