---
title: "检验Base64 二进制值的大于比较：Java 查询实验 base64Binary-greater-than"
description: "数量这一关没分出胜负。让返回值上台。从 xs:base64Binary(\"\") ge  xs:base64Binary(\"AAE=\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"false\" → \"true\"。"
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:base64Binary("") ge  xs:base64Binary("AAE=")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:base64Binary(\"\") ge  xs:base64Binary(\"AAE=\")",
            "xs:base64Binary(\"AA==\") gt xs:base64Binary(\"\")"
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
  xs:boolean = [false]
items = 1
  xs:boolean = [true]
```

在表达式中找出比较两侧的类型和比较符。一般比较会在序列中寻找满足条件的配对；值比较针对至多一个原子值。把类型和基数记录在测试名里。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/base64Binary-greater-than.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/base64Binary-greater-than.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检验年份的相等性：Java 查询实验 gYear-equal](/zh/blog/java-xquery-op-gyear-equal/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`xs:base64Binary("") ge  xs:base64Binary("AAE=")` 交给 Java 的是布尔值 `false`。我会给这个测试再加一条断言，核对序列里的项确实是 `xs:boolean`。把字符串 `"false"` 交给 `fn:boolean`，结果反而是 `true`，因为它有五个字符。

## 思考

`xs:base64Binary("") ge  xs:base64Binary("AAE=")` 得到 `false`。如果把它的输出写成字符串再读回来，用 `xs:boolean` 转换和用 `fn:boolean` 判断，哪种做法能保留原来的真假？再试一下相反的值。
