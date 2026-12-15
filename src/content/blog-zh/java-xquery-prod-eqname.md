---
title: "用扩展限定名定位元素：Java 查询实验 EQName"
description: "从 for $Q{}T in 1 to 5 return $Q{  }T + $T 开始，Saxon-HE 12.5 在 Java 17 上依次返回 5、1、1 项。结果到底要用几只口袋装？"
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `for $Q{}T in 1 to 5 return $Q{  }T + $T`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 5、1、1 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for $Q{}T in 1 to 5 return $Q{  }T + $T",
            "let $Q{%7D}a := 12, $Q{}b := 13\n         return $Q{%7D}a + $b",
            "let $f := function($Q{''}a, $Q{http:}a) { $Q{''}a + $Q{http:}a }\n         return $f(15, 27)"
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
items = 5
  xs:integer = [2]
  xs:integer = [4]
  xs:integer = [6]
  xs:integer = [8]
  xs:integer = [10]
items = 1
  xs:integer = [25]
items = 1
  xs:integer = [42]
```

先看结果属于节点、原子值还是容器，再决定是否序列化。读取字符串值会丢掉一部分结构；若要验证名称、命名空间或子项，应对原结果做断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/EQName.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/EQName.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按路径步骤取值：Java 查询实验 StepExpr](/zh/blog/java-xquery-prod-stepexpr/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我把 `for $Q{}T in 1 to 5 return $Q{  }T + $T` 交给只读首项的调用方，能留下的就只有 `2`。本次查询共返回 5 项，最后一项是 `10`。只断言第一项，少返回 4 项也可能通过。

## 思考

回到 `for $Q{}T in 1 to 5 return $Q{  }T + $T` 所在的这组查询。怎样为第 1 组的 5 项结果写一个测试，让它既能发现漏项，也能发现顺序变化？
