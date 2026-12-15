---
title: "提取分隔符之前的文本：Java 查询实验 substring-before"
description: "计数这场比赛平局，别漏看类型栏。从 fn:substring-before(\"AAAAABBBBBCCCCC\",\"BBBBB\") 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:boolean。"
pubDate: 2026-06-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:substring-before("AAAAABBBBBCCCCC","BBBBB")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:substring-before(\"AAAAABBBBBCCCCC\",\"BBBBB\")",
            "substring-before(\"a string\", \"not in other\") eq \"\""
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
  xs:string = [AAAAA]
items = 1
  xs:boolean = [true]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/substring-before.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/substring-before.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [转换为大写文本：Java 查询实验 upper-case](/zh/blog/java-xquery-fn-upper-case/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`fn:substring-before("AAAAABBBBBCCCCC","BBBBB")` 和第 2 条都只返回一项，类型却从 `xs:string` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `substring-before("a string", "not in other") eq ""` 给出的 `xs:boolean`？
