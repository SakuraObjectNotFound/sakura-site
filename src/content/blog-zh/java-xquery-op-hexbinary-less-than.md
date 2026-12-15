---
title: "检验十六进制二进制值的小于比较：Java 查询实验 hexBinary-less-than"
description: "计数器给了同一个答案，换个问题考考它。从 xs:untypedAtomic(\"0001\") < xs:hexBinary(\"0002\") 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:boolean → xs:hexBinary。"
pubDate: 2026-05-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:untypedAtomic("0001") < xs:hexBinary("0002")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:untypedAtomic(\"0001\") < xs:hexBinary(\"0002\")",
            "xs:hexBinary(\"FF\") lt xs:hexBinary(\"aa\")",
            "min((xs:hexBinary('aa'), xs:hexBinary('bb'), xs:hexBinary('88')))"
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
items = 1
  xs:hexBinary = [88]
```

在表达式中找出比较两侧的类型和比较符。一般比较会在序列中寻找满足条件的配对；值比较针对至多一个原子值。把类型和基数记录在测试名里。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/hexBinary-less-than.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/hexBinary-less-than.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [年月时长与日期时间相加：Java 查询实验 add-yearMonthDuration-to-dateTime](/zh/blog/java-xquery-op-add-yearmonthduration-to-datetime/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`xs:untypedAtomic("0001") < xs:hexBinary("0002")` 和第 3 条都只返回一项，类型却从 `xs:boolean` 换成了 `xs:hexBinary`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:boolean`，它该怎样处理 `min((xs:hexBinary('aa'), xs:hexBinary('bb'), xs:hexBinary('88')))` 给出的 `xs:hexBinary`？
