---
title: "提取节点的本地名：Java 查询实验 local-name"
description: "从 fn:count(fn:local-name((comment {\"A Comment Node\"}))) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:string → xs:string。单看数量像复制粘贴，展开内容再判断。"
pubDate: 2026-11-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:count(fn:local-name((comment {"A Comment Node"})))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:count(fn:local-name((comment {\"A Comment Node\"})))",
            "fn:string(fn:local-name(element anElement {\"Some content\"}))",
            "fn:string(fn:local-name(attribute anAttribute {\"Attribute Value\"}))"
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
  xs:integer = [1]
items = 1
  xs:string = [anElement]
items = 1
  xs:string = [anAttribute]
```

先看结果属于节点、原子值还是容器，再决定是否序列化。读取字符串值会丢掉一部分结构；若要验证名称、命名空间或子项，应对原结果做断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/local-name.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/local-name.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [格式化日期时间：Java 查询实验 format-dateTime](/zh/blog/java-xquery-fn-format-datetime/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`fn:count(fn:local-name((comment {"A Comment Node"})))` 和第 2 条都只返回一项，类型却从 `xs:integer` 换成了 `xs:string`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:integer`，它该怎样处理 `fn:string(fn:local-name(element anElement {"Some content"}))` 给出的 `xs:string`？
