---
title: "求节点差集：Java 查询实验 except"
description: "同样的条目数，能放心用同一个类型接吗？从 count(<e/>/(a except attribute {\"name\"} {()})) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean。"
pubDate: 2026-03-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `count(<e/>/(a except attribute {"name"} {()}))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "count(<e/>/(a except attribute {\"name\"} {()}))",
            "empty(<e/>/(author except schema-attribute))"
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
  xs:integer = [0]
items = 1
  xs:boolean = [true]
```

节点有身份和文档位置。即使两个节点打印出相同的文本，也有可能是两次构造得到的不同节点。做集合或排序检查时先追踪来源。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/except.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/except.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [判断节点身份：Java 查询实验 is-same-node](/zh/blog/java-xquery-op-is-same-node/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`count(<e/>/(a except attribute {"name"} {()}))` 和第 2 条都只返回一项，类型却从 `xs:integer` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:integer`，它该怎样处理 `empty(<e/>/(author except schema-attribute))` 给出的 `xs:boolean`？
