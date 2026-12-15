---
title: "检查后缀：Java 查询实验 ends-with"
description: "从 fn:ends-with(\"AAAAABBBBBCCCCC\",\"BBBBB\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"false\" → \"true\"。计数这场比赛平局，别漏看类型栏。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:ends-with("AAAAABBBBBCCCCC","BBBBB")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:ends-with(\"AAAAABBBBBCCCCC\",\"BBBBB\")",
            "fn:ends-with(\"A Character String\",\"\")"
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

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/ends-with.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/ends-with.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从日期时间中取时区：Java 查询实验 timezone-from-dateTime](/zh/blog/java-xquery-fn-timezone-from-datetime/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`fn:ends-with("AAAAABBBBBCCCCC","BBBBB")` 交给 Java 的是布尔值 `false`。我会给这个测试再加一条断言，核对序列里的项确实是 `xs:boolean`。把字符串 `"false"` 交给 `fn:boolean`，结果反而是 `true`，因为它有五个字符。

## 思考

`fn:ends-with("AAAAABBBBBCCCCC","BBBBB")` 得到 `false`。如果把它的输出写成字符串再读回来，用 `xs:boolean` 转换和用 `fn:boolean` 判断，哪种做法能保留原来的真假？再试一下相反的值。
