---
title: "组织元素内容：Java 查询实验 DirElemContent"
description: "每轮一样多，下一步该查条目的身份证了。从 data(<e>dsa</e>) instance of xs:untypedAtomic 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:integer → xs:integer。"
pubDate: 2026-06-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `data(<e>dsa</e>) instance of xs:untypedAtomic`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "data(<e>dsa</e>) instance of xs:untypedAtomic",
            "count((<elem>{1,'a',<a/>,3.5,4e2}</elem>)/text())",
            "count((<elem>{1,'a',3.5,4e2}</elem>)/text())"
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
  xs:integer = [2]
items = 1
  xs:integer = [1]
```

先看结果属于节点、原子值还是容器，再决定是否序列化。读取字符串值会丢掉一部分结构；若要验证名称、命名空间或子项，应对原结果做断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/DirElemContent.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/DirElemContent.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检查运行时类型：Java 查询实验 InstanceofExpr](/zh/blog/java-xquery-prod-instanceofexpr/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`data(<e>dsa</e>) instance of xs:untypedAtomic` 和第 2 条都只返回一项，类型却从 `xs:boolean` 换成了 `xs:integer`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:boolean`，它该怎样处理 `count((<elem>{1,'a',<a/>,3.5,4e2}</elem>)/text())` 给出的 `xs:integer`？
