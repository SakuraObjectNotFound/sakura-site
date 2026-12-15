---
title: "在 Java 中转换Base64 二进制值：Java 查询实验 base64Binary"
description: "从 xs:base64Binary(xs:hexBinary(\"01020304\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:base64Binary → xs:hexBinary → xs:base64Binary。座位都坐满了，看看每轮坐的是谁。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:base64Binary(xs:hexBinary("01020304"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:base64Binary(xs:hexBinary(\"01020304\"))",
            "xs:hexBinary(xs:base64Binary(\"AQIDBA==\"))",
            "xs:base64Binary(xs:hexBinary(\"aabbcc\"))"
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
  xs:base64Binary = [AQIDBA==]
items = 1
  xs:hexBinary = [01020304]
items = 1
  xs:base64Binary = [qrvM]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · xs/base64Binary.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/xs/base64Binary.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [在 Java 中转换规范化字符串：Java 查询实验 normalizedString](/zh/blog/java-xquery-xs-normalizedstring/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`xs:base64Binary(xs:hexBinary("01020304"))` 和第 2 条都只返回一项，类型却从 `xs:base64Binary` 换成了 `xs:hexBinary`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:base64Binary`，它该怎样处理 `xs:hexBinary(xs:base64Binary("AQIDBA=="))` 给出的 `xs:hexBinary`？
