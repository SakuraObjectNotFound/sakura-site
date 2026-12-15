---
title: "执行显式类型转换：Java 查询实验 CastExpr.schema"
description: "从 xs:QName(\"value1\") cast as xs:QName 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:QName → xs:boolean。几轮点名人数没变，细看结果才有意思。"
pubDate: 2026-01-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:QName("value1") cast as xs:QName`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:QName(\"value1\") cast as xs:QName",
            "\"a b 12\" castable as xs:IDREFS"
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
  xs:QName = [value1]
items = 1
  xs:boolean = [false]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/CastExpr.schema.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/CastExpr.schema.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检查映射类型：Java 查询实验 MapTest](/zh/blog/java-xquery-prod-maptest/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`xs:QName("value1") cast as xs:QName` 和第 2 条都只返回一项，类型却从 `xs:QName` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:QName`，它该怎样处理 `"a b 12" castable as xs:IDREFS` 给出的 `xs:boolean`？
