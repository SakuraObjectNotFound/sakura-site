---
title: "执行显式类型转换：Java 查询实验 CastExpr"
description: "同样的条目数，能放心用同一个类型接吗？从 not(xs:float(\"3.4e5\") castable as xs:dateTime) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:QName。"
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `not(xs:float("3.4e5") castable as xs:dateTime)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "not(xs:float(\"3.4e5\") castable as xs:dateTime)",
            "let $var := \"ABC\" return $var cast as xs:QName"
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
  xs:QName = [ABC]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/CastExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/CastExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [读取映射或数组项：Java 查询实验 Lookup](/zh/blog/java-xquery-prod-lookup/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`not(xs:float("3.4e5") castable as xs:dateTime)` 和第 2 条都只返回一项，类型却从 `xs:boolean` 换成了 `xs:QName`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:boolean`，它该怎样处理 `let $var := "ABC" return $var cast as xs:QName` 给出的 `xs:QName`？
