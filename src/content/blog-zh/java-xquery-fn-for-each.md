---
title: "对每一个条目应用函数：Java 查询实验 for-each"
description: "在 Java 17 中用 Saxon-HE 12.5 对每一个条目应用函数。本例并排记录每次查询返回的条目数量和内容，跟踪 for-each 在不同输入上的结果。"
pubDate: 2026-07-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

资料归档日为 2026-07-08，本文首次发布于 2026-12-12。

读取查询结果时，空序列与含一个空串的序列会在打印时看起来相像。本例把条目数和每项的字符串值分别输出。第一项查询是 `for-each((4, 5, 6), [(), (), (), "four", "five", "six"])`。

## 在 JVM 里运行这些查询
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for-each((4, 5, 6), [(), (), (), \"four\", \"five\", \"six\"])",
            "for-each((\"john\", \"mary\", \"jane\", \"anne\", \"peter\", \"ian\"), function($x){upper-case($x)})",
            "for-each((\"john\", \"mary\", \"jane\", \"anne\", \"peter\", \"ian\"), function($x){$x[contains(., 'e')]})"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                System.out.println("  value = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 3
  value = [four]
  value = [five]
  value = [six]
items = 6
  value = [JOHN]
  value = [MARY]
  value = [JANE]
  value = [ANNE]
  value = [PETER]
  value = [IAN]
items = 3
  value = [jane]
  value = [anne]
  value = [peter]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

样本取自下方固定提交里的 QT3 用例。验证时也执行了这些用例提供的结果断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/for-each.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/for-each.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [判断两个字符串的顺序：Java 查询实验 compare](/zh/blog/java-xquery-fn-compare/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
第一组返回 `["four", "five", "six"]`，第二组是 `["JOHN", "MARY", "JANE", "ANNE", "PETER", "IAN"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
如果下游只保存一个字符串，还需要保存哪些类型、顺序或条目数量信息才能恢复本例的差异？
