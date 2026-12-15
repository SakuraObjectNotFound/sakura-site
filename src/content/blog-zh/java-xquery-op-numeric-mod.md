---
title: "数值余数：Java 查询实验 numeric-mod"
description: "从 xs:float(\"-10000000\") mod xs:float(\"-10000000\") 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:float → xs:double → xs:boolean。数完条目先别下班，再翻翻每一项的名牌。"
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:float("-10000000") mod xs:float("-10000000")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:float(\"-10000000\") mod xs:float(\"-10000000\")",
            "xs:double(\"10000000\") mod xs:double(\"10000000\")",
            "(xs:decimal(5) mod xs:untypedAtomic(\"3\")) eq 2"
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
  xs:float = [-0]
items = 1
  xs:double = [0]
items = 1
  xs:boolean = [true]
```

把输入数值类型和输出数值写在一起。显示相同的两个数字可能分别来自整数、十进制数或双精度数，后续的除法与舍入会用到这项区别。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/numeric-mod.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/numeric-mod.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检验年月的相等性：Java 查询实验 gYearMonth-equal](/zh/blog/java-xquery-op-gyearmonth-equal/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`xs:float("-10000000") mod xs:float("-10000000")` 和第 2 条都只返回一项，类型却从 `xs:float` 换成了 `xs:double`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:float`，它该怎样处理 `xs:double("10000000") mod xs:double("10000000")` 给出的 `xs:double`？
