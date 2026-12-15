---
title: "定位节点所在树的根：Java 查询实验 root"
description: "几轮点名人数没变，细看结果才有意思。从 let $var := text {\"a text Node\"} return fn:root($var) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、1 项。"
pubDate: 2026-01-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `let $var := text {"a text Node"} return fn:root($var)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $var := text {\"a text Node\"} return fn:root($var)",
            "fn:root(text {\"A text Node\"})",
            "fn:root(text{\"text node\"})"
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
  XdmNode = [a text Node]
items = 1
  XdmNode = [A text Node]
items = 1
  XdmNode = [text node]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/root.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/root.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [将 XML 表示还原为 JSON：Java 查询实验 xml-to-json](/zh/blog/java-xquery-fn-xml-to-json/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`let $var := text {"a text Node"} return fn:root($var)` 的结果仍是节点。取出 `a text Node` 只能看见它的文本，若要沿父子关系继续查询，就得把 `XdmNode` 本身留下来。

## 思考

在 Java 端对返回的节点再调用一次 `getRoot()`，得到的节点和原节点有什么关系？
