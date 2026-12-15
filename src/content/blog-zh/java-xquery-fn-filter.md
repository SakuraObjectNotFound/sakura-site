---
title: "按函数筛选条目：Java 查询实验 filter"
description: "从 filter((12, 4, 46, 23, -8), function($x){$x gt 10}) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 3、2、3 项。条目排着队出来，哪一轮得加凳子？"
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `filter((12, 4, 46, 23, -8), function($x){$x gt 10})`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 3、2、3 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "filter((12, 4, 46, 23, -8), function($x){$x gt 10})",
            "filter((4, 5, 6), [1, 2, 3, true(), false(), true()])",
            "filter((\"apple\", \"pear\", \"apricot\", \"advocado\", \"orange\"),starts-with(?, \"a\"))"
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
items = 3
  xs:integer = [12]
  xs:integer = [46]
  xs:integer = [23]
items = 2
  xs:integer = [4]
  xs:integer = [6]
items = 3
  xs:string = [apple]
  xs:string = [apricot]
  xs:string = [advocado]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/filter.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/filter.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从时长中取分钟：Java 查询实验 minutes-from-duration](/zh/blog/java-xquery-fn-minutes-from-duration/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

我把 `filter((12, 4, 46, 23, -8), function($x){$x gt 10})` 交给只读首项的调用方，能留下的就只有 `12`。本次查询共返回 3 项，最后一项是 `23`。只断言第一项，少返回 2 项也可能通过。

## 思考

回到 `filter((12, 4, 46, 23, -8), function($x){$x gt 10})` 所在的这组查询。怎样为第 1 组的 3 项结果写一个测试，让它既能发现漏项，也能发现顺序变化？
