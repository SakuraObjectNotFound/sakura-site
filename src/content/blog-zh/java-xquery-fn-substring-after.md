---
title: "提取分隔符之后的文本：Java 查询实验 substring-after"
description: "几轮点名人数没变，细看结果才有意思。从 substring-after(\"abcdefgedij\", \"def\") eq \"gedij\" 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:string → xs:string。"
pubDate: 2026-04-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `substring-after("abcdefgedij", "def") eq "gedij"`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "substring-after(\"abcdefgedij\", \"def\") eq \"gedij\"",
            "fn:substring-after(\"AAAAABBBBBCCCCC\",\"BBBBB\")",
            "fn:substring-after(\"12345\",\"1234\")"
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
  xs:string = [CCCCC]
items = 1
  xs:string = [5]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/substring-after.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/substring-after.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按函数筛选条目：Java 查询实验 filter](/zh/blog/java-xquery-fn-filter/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`substring-after("abcdefgedij", "def") eq "gedij"` 和第 2 条都只返回一项，类型却从 `xs:boolean` 换成了 `xs:string`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:boolean`，它该怎样处理 `fn:substring-after("AAAAABBBBBCCCCC","BBBBB")` 给出的 `xs:string`？
