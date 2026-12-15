---
title: "在 Java 中转换规范化字符串：Java 查询实验 normalizedString"
description: "从 xs:normalizedString(xs:normalizedString(\"test\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:normalizedString → xs:boolean → xs:normalizedString。同样的条目数，能放心用同一个类型接吗？"
pubDate: 2026-08-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:normalizedString(xs:normalizedString("test"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:normalizedString(xs:normalizedString(\"test\"))",
            "xs:normalizedString(\"test\") castable as xs:normalizedString",
            "xs:normalizedString(5)"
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
  xs:normalizedString = [test]
items = 1
  xs:boolean = [true]
items = 1
  xs:normalizedString = [5]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · xs/normalizedString.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/xs/normalizedString.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [在 Java 中转换数值：Java 查询实验 numeric](/zh/blog/java-xquery-xs-numeric/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`xs:normalizedString(xs:normalizedString("test"))` 和第 2 条都只返回一项，类型却从 `xs:normalizedString` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:normalizedString`，它该怎样处理 `xs:normalizedString("test") castable as xs:normalizedString` 给出的 `xs:boolean`？
