---
title: "解析 JSON 数据：Java 查询实验 parse-json"
description: "这组结果有个空座，别给它填上空字符串。从 parse-json('false', map{'spec':'RFC4627'}) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、0 项。"
pubDate: 2026-05-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `parse-json('false', map{'spec':'RFC4627'})`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 1、1、0 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "parse-json('false', map{'spec':'RFC4627'})",
            "parse-json('93.7', map{'spec':'RFC4627'})",
            "parse-json('null', map{'spec':'RFC4627'})"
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
  xs:double = [93.7]
items = 0
```

先看结果属于节点、原子值还是容器，再决定是否序列化。读取字符串值会丢掉一部分结构；若要验证名称、命名空间或子项，应对原结果做断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/parse-json.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/parse-json.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按语言标记选择内容：Java 查询实验 lang](/zh/blog/java-xquery-fn-lang/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`parse-json('null', map{'spec':'RFC4627'})` 的结果是空序列。这里的 `items = 0` 很关键。即使一项的值为空字符串，Java 也会进一次循环，这条查询却一次也不进。

## 思考

回到 `parse-json('false', map{'spec':'RFC4627'})` 所在的这组查询。第 3 条查询若改为返回 `("")`，`count` 和 `exists` 各会给出什么结果？调用方能保留这两种空值的区别吗？
